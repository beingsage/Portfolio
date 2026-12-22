"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GitPullRequest, GitMerge, MessageSquare, X } from "lucide-react";

type Contribution = {
  id: number;
  number: number;
  title: string;
  url: string;
  body: string;
  state: "open" | "closed";
  comments: number;
  createdAt: string;
  updatedAt: string;
  repository: string;
  labels: string[];
};
type Thread = {
  pull: {
    number: number; title: string; url: string; body: string; state: string; mergedAt: string | null;
    createdAt: string; updatedAt: string; additions: number; deletions: number; changedFiles: number; commits: number; author: string;
  };
  comments: Array<{ kind: string; id: number; author: string; body: string; date: string; url: string; state?: string; path?: string; line?: number | null }>;
};

const dateLabel = (date: string) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));

export default function OpenSourceGallery() {
  const [items, setItems] = useState<Contribution[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Contribution | null>(null);
  const [thread, setThread] = useState<Thread | null>(null);
  const [threadStatus, setThreadStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github-contributions", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Contribution feed unavailable");
        return response.json() as Promise<{ items: Contribution[] }>;
      })
      .then((result) => { setItems(result.items); setStatus("ready"); })
      .catch((error: unknown) => { if (!(error instanceof Error && error.name === "AbortError")) setStatus("error"); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    setThread(null);
    setThreadStatus("loading");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    fetch(`/api/github-contributions/thread?repo=${encodeURIComponent(selected.repository)}&number=${selected.number}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Thread unavailable");
        return response.json() as Promise<Thread>;
      })
      .then((result) => { setThread(result); setThreadStatus("ready"); })
      .catch((error: unknown) => { if (!(error instanceof Error && error.name === "AbortError")) setThreadStatus("error"); });
    return () => {
      controller.abort();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => [item.title, item.repository, item.body, ...item.labels].join(" ").toLowerCase().includes(query));
  }, [items, search]);

  return (
    <div className="mt-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-line bg-paper p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-sky-soft text-blue-accent"><GitPullRequest size={19} /></span>
          <div><h4 className="font-semibold text-blue-ink">Pull request threads</h4><p className="mt-1 text-xs text-blue-muted">Full descriptions, reviews, inline notes, and discussion</p></div>
        </div>
        <label className="w-full sm:w-72"><span className="sr-only">Search contribution threads</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search repos, titles, labels" className="w-full rounded-xl border border-blue-line bg-ice px-3.5 py-2.5 text-sm text-blue-ink outline-none placeholder:text-blue-muted focus:border-blue-accent" /></label>
      </div>

      {status === "loading" ? <p role="status" className="rounded-2xl border border-blue-line bg-paper px-5 py-8 text-sm text-blue-muted">Loading public GitHub contribution threads…</p> : null}
      {status === "error" ? <p role="status" className="rounded-2xl border border-dashed border-blue-line bg-paper px-5 py-8 text-sm leading-6 text-blue-muted">The GitHub contribution feed is temporarily unavailable. The gallery will show your authored pull requests and complete conversation when GitHub responds.</p> : null}
      {status === "ready" && !filtered.length ? <p className="rounded-2xl border border-dashed border-blue-line bg-paper px-5 py-8 text-sm text-blue-muted">{items.length ? "No pull requests match that search." : "No public pull requests were found for this GitHub account."}</p> : null}

      {filtered.length > 0 && (
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="group flex min-w-0 flex-col rounded-2xl border border-blue-line bg-paper p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-accent/50 hover:shadow-lg sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-2.5 py-1 text-blue-accent"><GitPullRequest size={13} /> {item.state}</span>
                <span className="font-mono">{item.repository} · #{item.number}</span>
                <time className="ml-auto" dateTime={item.updatedAt}>Updated {dateLabel(item.updatedAt)}</time>
              </div>
              <h4 className="mt-4 text-lg font-semibold leading-6 text-blue-ink sm:text-xl">{item.title}</h4>
              <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-blue-copy">{item.body || "No pull request description."}</p>
              {item.labels.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{item.labels.map((label) => <span key={label} className="rounded-full border border-blue-line px-2.5 py-1 font-mono text-[10px] text-blue-muted">{label}</span>)}</div>}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-blue-line pt-4 mt-5">
                <span className="inline-flex items-center gap-1.5 text-xs text-blue-muted"><MessageSquare size={14} /> {item.comments} discussion comments</span>
                <button type="button" onClick={() => setSelected(item)} className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-accent">
                  Read full thread <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[170] grid place-items-center bg-black/65 p-3 backdrop-blur-sm sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
            <motion.section role="dialog" aria-modal="true" aria-labelledby="contribution-thread-title" initial={{ opacity: 0, y: 18, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.99 }} className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-blue-line bg-ice text-blue-ink shadow-2xl">
              <header className="flex items-start justify-between gap-4 border-b border-blue-line bg-paper px-5 py-4 sm:px-7">
                <div className="min-w-0"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-muted">{selected.repository} · pull request #{selected.number}</p><h2 id="contribution-thread-title" className="mt-2 line-clamp-2 text-lg font-semibold sm:text-xl">{selected.title}</h2></div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close pull request thread" className="shrink-0 rounded-full p-2 text-blue-muted transition hover:bg-sky-soft hover:text-blue-ink"><X size={19} /></button>
              </header>
              <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-7">
                {threadStatus === "loading" && <p role="status" className="rounded-2xl border border-blue-line bg-paper p-6 text-sm text-blue-muted">Loading the complete pull request thread…</p>}
                {threadStatus === "error" && <p role="alert" className="rounded-2xl border border-amber-300 bg-paper p-6 text-sm leading-6 text-blue-copy">Could not load the full discussion. GitHub may be rate limiting requests. You can still open the original thread on GitHub.</p>}
                {threadStatus === "ready" && thread && (
                  <>
                    <div className="rounded-2xl border border-blue-line bg-paper p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-blue-muted">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-2.5 py-1 text-blue-accent">{thread.pull.mergedAt ? <GitMerge size={13} /> : <GitPullRequest size={13} />}{thread.pull.mergedAt ? "Merged" : thread.pull.state}</span>
                        <span>Opened by {thread.pull.author} · {dateLabel(thread.pull.createdAt)}</span>
                      </div>
                      <pre className="mt-5 whitespace-pre-wrap break-words font-sans text-sm leading-7 text-blue-copy">{thread.pull.body || "No pull request description."}</pre>
                      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-blue-line pt-4 font-mono text-[11px] text-blue-muted"><span>+{thread.pull.additions} additions</span><span>−{thread.pull.deletions} deletions</span><span>{thread.pull.changedFiles} files changed</span><span>{thread.pull.commits} commits</span></div>
                    </div>
                    <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-blue-line" /><h3 className="font-mono text-xs uppercase tracking-[0.16em] text-blue-muted">Complete discussion · {thread.comments.length}</h3><span className="h-px flex-1 bg-blue-line" /></div>
                    {thread.comments.length ? <div className="space-y-3">{thread.comments.map((comment) => (
                      <article key={`${comment.kind}-${comment.id}`} className="rounded-2xl border border-blue-line bg-paper p-4 sm:p-5">
                        <header className="flex flex-wrap items-center gap-2 text-xs"><span className="font-semibold text-blue-ink">{comment.author}</span><span className="rounded-full bg-sky-soft px-2 py-0.5 font-mono text-[9px] uppercase text-blue-accent">{comment.kind}{comment.state ? ` · ${comment.state}` : ""}</span>{comment.path && <span className="font-mono text-blue-muted">{comment.path}{comment.line ? `:${comment.line}` : ""}</span>}<time className="ml-auto text-blue-muted" dateTime={comment.date}>{dateLabel(comment.date)}</time><a href={comment.url} target="_blank" rel="noopener noreferrer" aria-label="Open comment on GitHub" className="text-blue-accent hover:underline">↗</a></header>
                        <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-6 text-blue-copy">{comment.body || "No written comment."}</pre>
                      </article>
                    ))}</div> : <p className="rounded-2xl border border-dashed border-blue-line bg-paper p-5 text-sm text-blue-muted">There are no issue comments or reviews on this pull request.</p>}
                  </>
                )}
              </div>
              <footer className="border-t border-blue-line bg-paper px-5 py-4 sm:px-7"><a href={thread?.pull.url ?? selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-accent">Open on GitHub <ArrowUpRight size={15} /></a></footer>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
