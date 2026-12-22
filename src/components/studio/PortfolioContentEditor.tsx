"use client";

import { useEffect, useState, type ReactNode } from "react";

type JsonValue = null | string | number | boolean | JsonValue[] | { [key: string]: JsonValue };
type PathPart = string | number;
type UploadedMedia = { id: string; name: string; type: string; url: string; createdAt: string };

function isRecord(value: JsonValue): value is { [key: string]: JsonValue } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function labelFor(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function summaryFor(value: JsonValue, index: number) {
  if (isRecord(value)) {
    const title = value.title ?? value.name ?? value.degree ?? value.filename ?? value.company;
    if (typeof title === "string" && title.trim()) return `${index + 1}. ${title}`;
  }
  if (typeof value === "string" && value) return `${index + 1}. ${value}`;
  return `Entry ${index + 1}`;
}

function emptyLike(value: JsonValue): JsonValue {
  if (Array.isArray(value)) return [];
  if (isRecord(value)) return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, emptyLike(child)]));
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  if (value === null) return null;
  return "";
}

function setAtPath(root: JsonValue, path: PathPart[], nextValue: JsonValue): JsonValue {
  if (path.length === 0) return nextValue;
  const [part, ...rest] = path;
  if (Array.isArray(root) && typeof part === "number") {
    return root.map((item, index) => index === part ? setAtPath(item, rest, nextValue) : item);
  }
  if (isRecord(root) && typeof part === "string") {
    return { ...root, [part]: setAtPath(root[part] ?? null, rest, nextValue) };
  }
  return root;
}

function ContentField({
  label,
  value,
  path,
  onChange,
  onRemove,
}: {
  label: string;
  value: JsonValue;
  path: PathPart[];
  onChange: (path: PathPart[], value: JsonValue) => void;
  onRemove?: () => void;
}) {
  const child = (key: PathPart, childValue: JsonValue, childLabel: string, remove?: () => void) => (
    <ContentField
      key={`${String(key)}-${childLabel}`}
      label={childLabel}
      value={childValue}
      path={[...path, key]}
      onChange={onChange}
      onRemove={remove}
    />
  );

  let editor: ReactNode;
  if (Array.isArray(value)) {
    editor = (
      <div className="mt-2 space-y-2">
        {value.map((item, index) => (
          <div key={index} className="rounded-xl border border-line bg-paper p-3">
            {Array.isArray(item) || isRecord(item) ? (
              <details>
                <summary className="cursor-pointer text-sm font-medium">{summaryFor(item, index)}</summary>
                <div className="mt-3 space-y-3">
                  {child(index, item, `${label} ${index + 1}`)}
                  <button type="button" className="text-xs text-red-700 underline" onClick={() => onChange(path, value.filter((_, itemIndex) => itemIndex !== index))}>
                    Remove entry
                  </button>
                </div>
              </details>
            ) : (
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  {child(index, item, `${label} ${index + 1}`)}
                </div>
                <button type="button" aria-label={`Remove ${label} ${index + 1}`} className="mt-2 text-xs text-red-700" onClick={() => onChange(path, value.filter((_, itemIndex) => itemIndex !== index))}>Remove</button>
              </div>
            )}
          </div>
        ))}
        <button type="button" className="studio-button" onClick={() => onChange(path, [...value, emptyLike(value[0] ?? "")])}>
          Add {label.replace(/s$/, "")}
        </button>
      </div>
    );
  } else if (isRecord(value)) {
    editor = (
      <details open={path.length === 1} className="rounded-xl border border-line bg-paper p-3">
        <summary className="cursor-pointer text-sm font-semibold">{label}</summary>
        <div className="mt-3 space-y-3">
          {Object.entries(value).map(([key, childValue]) => child(key, childValue, labelFor(key)))}
        </div>
      </details>
    );
  } else if (typeof value === "boolean") {
    editor = (
      <label className="mt-1 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={value} onChange={(event) => onChange(path, event.target.checked)} />
        {value ? "Enabled" : "Disabled"}
      </label>
    );
  } else if (typeof value === "number") {
    editor = (
      <input className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm" type="number" value={value} onChange={(event) => {
        const number = Number(event.target.value);
        if (Number.isFinite(number)) onChange(path, number);
      }} />
    );
  } else {
    const text = value ?? "";
    const isLong = text.length > 100 || /description|subtitle|message|summary/i.test(label);
    editor = isLong ? (
      <textarea rows={Math.min(8, Math.max(3, Math.ceil(text.length / 90)))} value={text} onChange={(event) => onChange(path, event.target.value || (value === null ? null : ""))} className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm leading-6" />
    ) : (
      <input type="text" value={text} onChange={(event) => onChange(path, event.target.value || (value === null ? null : ""))} className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm" />
    );
  }

  if (Array.isArray(value)) {
    return (
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        {editor}
      </div>
    );
  }
  if (isRecord(value)) {
    return <div>{editor}</div>;
  }
  return (
    <label className="block text-xs font-medium text-muted">
      {label}
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">{editor}</div>
        {onRemove && <button type="button" className="mt-2 text-xs text-red-700" onClick={onRemove}>Remove</button>}
      </div>
    </label>
  );
}

export default function PortfolioContentEditor() {
  const [content, setContent] = useState<JsonValue | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/portfolio-content", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load portfolio content.");
        return response.json() as Promise<JsonValue>;
      })
      .then((value) => { if (active) setContent(value); })
      .catch((loadError: unknown) => { if (active) setError(loadError instanceof Error ? loadError.message : "Could not load portfolio content."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/media", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json() as { items?: UploadedMedia[]; error?: string };
        if (!response.ok) throw new Error(data.error || "Could not load uploaded media.");
        if (active) setUploadedMedia(data.items ?? []);
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Could not load uploaded media.");
      });
    return () => { active = false; };
  }, []);

  async function save() {
    if (!content) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/portfolio-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await response.json() as JsonValue;
      if (!response.ok) {
        const message = isRecord(data) && typeof data.error === "string" ? data.error : "Could not save portfolio content.";
        throw new Error(message);
      }
      setContent(data);
      setNotice("Website content saved. Refresh the portfolio to see the changes.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save portfolio content.");
    } finally {
      setSaving(false);
    }
  }

  async function upload(file?: File) {
    if (!file) return;
    setUploading(true);
    setError("");
    setNotice("");
    try {
      const form = new FormData();
      form.set("file", file);
      const response = await fetch("/api/media", { method: "POST", body: form });
      const data = await response.json() as JsonValue;
      if (!response.ok) {
        const message = isRecord(data) && typeof data.error === "string" ? data.error : "Could not upload this file.";
        throw new Error(message);
      }
      if (!isRecord(data) || typeof data.url !== "string") throw new Error("The upload returned no media URL.");
      const url = data.url;
      setUploadedUrl(url);
      setUploadedMedia((items) => [
        { id: url.split("/").at(-1) || file.name, name: file.name, type: file.type, url, createdAt: new Date().toISOString() },
        ...items.filter((item) => item.url !== url),
      ].slice(0, 100));
      setNotice("Media uploaded. Copy its URL into the matching image or video field below.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not upload this file.");
    } finally {
      setUploading(false);
    }
  }

  async function copyUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Media URL copied.");
    } catch (copyError) {
      setError(copyError instanceof Error ? copyError.message : "Could not copy the media URL.");
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 max-w-3xl">
        <h2 className="text-2xl font-semibold">Website content</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Edit owner-managed profile details, links, projects, experience, skills, credentials, research, education and media references. Upload images, videos or PDFs here; use the returned URL in the relevant content field.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-line bg-surface p-4">
        <label className="block text-sm font-semibold">Upload media
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm,application/pdf" disabled={uploading} onChange={(event) => upload(event.target.files?.[0])} className="mt-2 block w-full text-sm" />
        </label>
        <p className="mt-2 text-xs text-muted">JPEG, PNG, WebP, GIF, AVIF, MP4, WebM or PDF; maximum 12 MiB. Uploads are stored with the site database.</p>
        {uploadedUrl && <div className="mt-3 flex flex-wrap items-center gap-2">
          <code className="break-all rounded bg-paper px-2 py-1 text-xs">{uploadedUrl}</code>
          <button type="button" className="studio-button" onClick={() => copyUrl(uploadedUrl)}>Copy URL</button>
        </div>}
        {uploadedMedia.length > 0 && (
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-medium">Uploaded media ({uploadedMedia.length})</summary>
            <ul className="mt-2 space-y-2">
              {uploadedMedia.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-xs">
                  <span className="min-w-0 flex-1 break-all">{item.name} <span className="text-muted">({item.type})</span><br /><code>{item.url}</code></span>
                  <button type="button" className="studio-button" onClick={() => copyUrl(item.url)}>Copy URL</button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      {error && <p role="alert" className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="mb-4 rounded-xl border border-accent/30 bg-accent-soft p-3 text-sm">{notice}</p>}
      {loading ? <p className="py-8 text-sm text-muted">Loading saved content…</p> : content && isRecord(content) ? (
        <div className="space-y-3">
          {Object.entries(content).map(([key, value]) => (
            <ContentField
              key={key}
              label={labelFor(key)}
              value={value}
              path={[key]}
              onChange={(path, nextValue) => setContent((current) => current ? setAtPath(current, path, nextValue) : current)}
            />
          ))}
          <div className="sticky bottom-4 flex justify-end pt-4">
            <button type="button" disabled={saving || uploading} onClick={save} className="studio-button shadow-lg disabled:opacity-60">
              {saving ? "Saving…" : "Save website content"}
            </button>
          </div>
        </div>
      ) : !loading && <p className="py-8 text-sm text-muted">No editable portfolio content was returned.</p>}
    </section>
  );
}
