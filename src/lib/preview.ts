export type PreviewKind = "blog" | "paper" | "video" | "certificate";

export interface PreviewItem {
  kind: PreviewKind;
  title: string;
  url: string;
  description?: string;
  image?: string | null;
  publishedAt?: string;
}

export function openPreview(item: PreviewItem) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<PreviewItem>("portfolio:preview", { detail: item }));
}
