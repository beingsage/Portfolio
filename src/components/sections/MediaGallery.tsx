"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Play, RefreshCw } from "lucide-react";
import { openPreview, type PreviewItem } from "@/lib/preview";

type Source = "blogs" | "videos";
type GalleryItem = PreviewItem & { id: string; tags?: string[] };
type GalleryResponse = { items: GalleryItem[]; profileUrl: string; unavailable?: boolean };

export default function MediaGallery({ source }: { source: Source }) {
  const [data, setData] = useState<GalleryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const load = useCallback(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailed(false);
    fetch(`/api/feeds?source=${source}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Feed unavailable");
        return response.json() as Promise<GalleryResponse>;
      })
      .then((result) => { setData(result); setLoading(false); })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setFailed(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [source]);

  useEffect(() => load(), [load]);

  const isVideo = source === "videos";
  const title = isVideo ? "Videos from @bitsage_yt." : "Writing on Hashnode.";
  const profileUrl = data?.profileUrl ?? (isVideo ? "https://www.youtube.com/@bitsage_yt" : "https://hashnode.com/@sujal-beingsage");

  return (
    <section aria-labelledby={`${source}-gallery-title`} className="bg-ice px-4 py-9 sm:px-8 sm:py-12 lg:px-12">
      <div className="w-full">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b border-blue-line pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-muted">{isVideo ? "YouTube channel · @bitsage_yt" : "Public writing · Hashnode"}</p>
            <h2 id={`${source}-gallery-title`} className="mt-3 font-editorial text-4xl text-blue-ink sm:text-6xl">{title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-copy">{isVideo ? "Recent videos from the channel, with an inline watch preview." : "Published articles appear here automatically, with a readable preview window."}</p>
          </div>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-blue-line bg-paper px-4 py-2.5 text-sm font-semibold text-blue-ink transition hover:border-blue-accent">
            {isVideo ? "Open channel" : "Open Hashnode"} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>

        {loading ? (
          <div role="status" className="grid min-h-48 place-items-center text-sm text-muted">Loading {isVideo ? "videos" : "articles"}…</div>
        ) : failed || data?.unavailable ? (
          <div className="mt-6 rounded-2xl border border-line bg-paper px-5 py-6 sm:px-7">
            <p className="text-sm font-semibold text-ink">The {isVideo ? "YouTube" : "Hashnode"} feed is temporarily unavailable.</p>
            <p className="mt-2 text-sm leading-6 text-copy">Open the public profile to view the latest {isVideo ? "videos" : "writing"}.</p>
            <button type="button" onClick={() => { load(); }} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink"><RefreshCw size={14} aria-hidden="true" /> Try again</button>
          </div>
        ) : data?.items.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => (
              <article key={item.id} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-blue-line bg-paper shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <button type="button" className="relative aspect-[16/9] w-full overflow-hidden bg-sky-soft text-left" onClick={() => openPreview({ ...item, kind: source === "videos" ? "video" : "blog" })} aria-label={`Preview ${item.title}`}>
                  {item.image && !brokenImages[item.id] ? <img src={isVideo ? `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/hqdefault.jpg` : item.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBrokenImages((previous) => ({ ...previous, [item.id]: true }))} className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]" /> : <span className="absolute inset-0 grid place-items-center bg-sky-soft text-blue-accent">{isVideo ? <Play size={26} fill="currentColor" /> : <BookOpen size={26} />}</span>}
                  {isVideo && <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-black/75 text-white"><Play size={16} fill="currentColor" aria-hidden="true" /></span>}
                </button>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 text-[11px] text-muted">
                    <span className="font-mono uppercase tracking-wider text-blue-accent">{isVideo ? "Video" : "Article"}</span>
                    {item.publishedAt && <time dateTime={item.publishedAt}>{new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(item.publishedAt))}</time>}
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-6 text-blue-ink sm:text-lg">{item.title}</h3>
                  {item.description && <p className="mt-2 line-clamp-3 text-sm leading-6 text-blue-copy">{item.description}</p>}
                  {item.tags?.length ? <p className="mt-3 line-clamp-1 font-mono text-[10px] text-blue-muted">{item.tags.slice(0, 3).map((tag) => `#${tag}`).join("  ")}</p> : null}
                  <button type="button" onClick={() => openPreview({ ...item, kind: isVideo ? "video" : "blog" })} className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-blue-ink hover:text-blue-accent">
                    {isVideo ? "Watch preview" : "Read preview"} <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line bg-paper/70 px-5 py-7 sm:px-7">
            <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">{isVideo ? <Play size={17} /> : <BookOpen size={17} />}</span>
            <div>
              <p className="font-semibold text-ink">{isVideo ? "No public videos found yet." : "No public Hashnode posts found yet."}</p>
              <p className="mt-1 text-sm leading-6 text-copy">When a public post is published, it will appear here automatically.</p>
            </div>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-ink hover:underline">Visit {isVideo ? "the channel" : "the profile"} <span aria-hidden="true">↗</span></a>
          </div>
        )}
      </div>
    </section>
  );
}
