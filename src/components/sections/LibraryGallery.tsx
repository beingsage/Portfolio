import { ArrowUpRight, GitFork, Package, Star } from "lucide-react";
import type { GalleryProject } from "@/components/sections/ProjectGallery";

export default function LibraryGallery({ items }: { items: GalleryProject[] }) {
  if (!items.length) {
    return <p className="mt-5 rounded-2xl border border-dashed border-[var(--border)] bg-paper px-5 py-8 text-sm text-[var(--muted)]">No repositories tagged with <code>library</code> or <code>libraries</code> were found.</p>;
  }
  return (
    <div className="mt-5 grid gap-4 xl:grid-cols-2">
      {items.map((library, index) => (
        <article key={library.id} className="group grid min-w-0 grid-cols-[56px_minmax(0,1fr)] gap-4 rounded-2xl border border-[var(--border)] bg-paper p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:shadow-xl sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-6 sm:p-6">
          <div className="grid size-14 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] sm:size-[72px]"><Package size={25} strokeWidth={1.5} /></div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[var(--muted)]"><span>Library · {String(index + 1).padStart(2, "0")}</span>{library.language && <span className="rounded-full border border-[var(--border)] px-2 py-1 normal-case tracking-normal">{library.language}</span>}<span className="ml-auto inline-flex items-center gap-1"><Star size={12} />{library.stars}</span></div>
            <h4 className="mt-3 truncate font-editorial text-2xl text-[var(--ink)] sm:text-3xl">{library.name}</h4>
            {library.description && <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{library.description}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {library.topics.map((topic) => <span key={topic} className="rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-2.5 py-1 font-mono text-[10px] text-[var(--muted)]">{topic}</span>)}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]"><GitFork size={13} /> {library.forks} forks <span className="mx-1 opacity-50">·</span> Updated {new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(library.updatedAt))}</span>
              <a href={library.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--accent)]">Repository <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
