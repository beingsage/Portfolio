"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, FileText, Play, X } from "lucide-react";
import type { PreviewItem } from "@/lib/preview";

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith("youtu.be")) return parsed.pathname.slice(1);
    if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/")[2];
    return parsed.searchParams.get("v") ?? parsed.pathname.match(/\/shorts\/([^/]+)/)?.[1] ?? "";
  } catch {
    return "";
  }
}

export default function PreviewWindow() {
  const [item, setItem] = useState<PreviewItem | null>(null);

  useEffect(() => {
    const show = (event: Event) => setItem((event as CustomEvent<PreviewItem>).detail);
    const close = () => setItem(null);
    window.addEventListener("portfolio:preview", show);
    window.addEventListener("portfolio:preview-close", close);
    return () => {
      window.removeEventListener("portfolio:preview", show);
      window.removeEventListener("portfolio:preview-close", close);
    };
  }, []);

  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setItem(null);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", escape);
    };
  }, [item]);

  if (!item) return null;
  const videoId = item.kind === "video" ? youtubeId(item.url) : "";
  const isImage = item.kind === "certificate" && /\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(item.url);
  const isPdf = /\.pdf(?:$|[?#])/i.test(item.url);
  const Icon = item.kind === "video" ? Play : item.kind === "blog" ? BookOpen : FileText;

  return (
    <div className="fixed inset-0 z-[180] grid place-items-center bg-[#111713]/70 p-3 backdrop-blur-md sm:p-6" onClick={(event) => { if (event.target === event.currentTarget) setItem(null); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="preview-title" className="preview-window flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"><Icon size={17} aria-hidden="true" /></span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{item.kind} preview</p>
              <h2 id="preview-title" className="truncate text-sm font-semibold text-ink sm:text-base">{item.title}</h2>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-semibold text-ink transition hover:bg-surface-card sm:inline-flex">Open source <ArrowUpRight size={13} aria-hidden="true" /></a>
            <button type="button" autoFocus onClick={() => setItem(null)} aria-label="Close preview" className="rounded-full p-2 text-muted transition hover:bg-surface-card hover:text-ink"><X size={19} /></button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-auto bg-paper">
          {videoId ? (
            <div className="grid min-h-full place-items-center p-3 sm:p-6">
              <iframe className="aspect-video w-full max-w-4xl rounded-xl bg-black" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`} title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          ) : isImage ? (
            <div className="grid min-h-[45vh] place-items-center p-4 sm:p-8"><img src={item.url} alt={item.title} className="max-h-[72vh] max-w-full rounded-lg object-contain" /></div>
          ) : item.kind === "paper" && isPdf ? (
            <iframe title={item.title} src={item.url} className="h-[74vh] w-full bg-white" />
          ) : item.kind === "certificate" ? (
            <iframe title={item.title} src={item.url} className="h-[68vh] w-full bg-white" />
          ) : item.kind === "paper" ? (
            <div className="grid min-h-[52vh] place-items-center p-8 text-center">
              <div className="max-w-2xl">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent"><FileText size={25} aria-hidden="true" /></span>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-muted">Research paper</p>
                <p className="mt-3 font-editorial text-3xl text-ink sm:text-4xl">{item.title}</p>
                {item.description && <p className="mt-4 text-sm leading-7 text-copy">{item.description}</p>}
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition hover:opacity-85">Read paper <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl px-5 py-8 sm:px-10 sm:py-12">
              {item.image && <img src={item.image} alt="" className="mb-7 max-h-64 w-full rounded-xl object-cover object-center" />}
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Hashnode article</p>
              {item.publishedAt && <time dateTime={item.publishedAt} className="mt-2 block text-xs text-muted">{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(item.publishedAt))}</time>}
              <h3 className="mt-3 font-editorial text-4xl leading-tight text-ink sm:text-5xl">{item.title}</h3>
              {item.description && <p className="mt-5 whitespace-pre-line text-base leading-7 text-copy">{item.description}</p>}
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition hover:opacity-85">Continue reading <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          )}
        </div>
        <footer className="flex shrink-0 justify-end border-t border-line px-4 py-3 sm:hidden"><a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">Open source <ArrowUpRight size={13} aria-hidden="true" /></a></footer>
      </section>
    </div>
  );
}
