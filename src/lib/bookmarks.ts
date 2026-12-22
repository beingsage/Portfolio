export const bookmarkKinds = {
  link: "Link",
  video: "Video",
  image: "Image",
  diagram: "Diagram",
  file: "File",
  script: "Script",
  note: "Note",
} as const;

export type BookmarkKind = keyof typeof bookmarkKinds;
export type Bookmark = {
  _id: string;
  title: string;
  kind: BookmarkKind;
  text: string;
  url?: string;
  file?: { name: string; size: number; preview: boolean };
  public: boolean;
};

export const maxBookmarkBytes = 4 * 1024 * 1024;
export const maxBookmarkText = 20_000;

export function isBookmarkKind(value: unknown): value is BookmarkKind {
  return typeof value === "string" && Object.hasOwn(bookmarkKinds, value);
}

export function needsFile(kind: BookmarkKind) {
  return kind === "image" || kind === "diagram" || kind === "file";
}

export function needsUrl(kind: BookmarkKind) {
  return kind === "link" || kind === "video";
}

// Only raster images with recognized signatures can be displayed inline.
// Never trust an extension or a MIME type supplied by the browser.
export function previewType(bytes: Uint8Array) {
  const starts = (...signature: number[]) => signature.every((value, i) => bytes[i] === value);
  if (starts(0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10)) return "image/png";
  if (starts(0xff, 0xd8, 0xff)) return "image/jpeg";
  const header = String.fromCharCode(...bytes.slice(0, 12));
  if (header.startsWith("GIF87a") || header.startsWith("GIF89a")) return "image/gif";
  if (header.startsWith("RIFF") && header.endsWith("WEBP") && header.length === 12) return "image/webp";
  return null;
}

type ParsedBookmark = { error: string } | { item: Omit<Bookmark, "_id">; bytes?: Uint8Array };

export async function parseBookmark(data: FormData): Promise<ParsedBookmark> {
  const kind = data.get("kind");
  const title = data.get("title");
  const text = data.get("text") ?? "";
  if (!isBookmarkKind(kind)) return { error: "Choose a bookmark type." };
  if (typeof title !== "string" || !title.trim() || title.length > 120) {
    return { error: "Use a title of 1 to 120 characters." };
  }
  if (typeof text !== "string" || text.length > maxBookmarkText) {
    return { error: "Use up to 20,000 characters." };
  }

  const item: Omit<Bookmark, "_id"> = {
    title: title.trim(),
    kind,
    text,
    public: data.get("public") === "true",
  };
  if (needsUrl(kind)) {
    const url = data.get("url");
    if (typeof url !== "string" || url.length > 2048 || !URL.canParse(url)) {
      return { error: "Enter a valid web address." };
    }
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
      return { error: "Use an HTTP or HTTPS link without credentials." };
    }
    if (/(^|\.)(youtube\.com|youtu\.be)$/i.test(parsed.hostname)) item.kind = "video";
    item.url = parsed.href;
  } else if (needsFile(kind)) {
    const file = data.get("file");
    if (!file || typeof file === "string" || !file.size || file.size > maxBookmarkBytes) {
      return { error: "Choose a nonempty file up to 4 MiB." };
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const preview = Boolean(previewType(bytes));
    if (kind === "image" && !preview) {
      return { error: "Choose a PNG, JPEG, GIF or WebP image. Other formats can be saved as files." };
    }
    const name = file.name.replace(/[/\\]/g, "_").slice(-240).toWellFormed() || "download";
    item.file = { name, size: bytes.length, preview };
    return { item, bytes };
  } else if (!text.trim()) {
    return { error: "Add some text to save this bookmark." };
  }
  return { item };
}
