"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight, BookmarkPlus, Bookmark as BookmarkIcon, CodeXml, Copy, Download,
  File, FileText, Globe2, Image as ImageIcon, Link2, LockKeyhole, Network,
  PlayCircle, Search, Trash2, X,
} from "lucide-react";
import {
  bookmarkKinds, maxBookmarkBytes, maxBookmarkText, needsFile, needsUrl,
  type Bookmark, type BookmarkKind,
} from "@/lib/bookmarks";
import { observeNearViewport } from "@/lib/observeNearViewport";
import styles from "./Bookmarks.module.css";

const icons = {
  link: Link2, video: PlayCircle, image: ImageIcon, diagram: Network,
  file: File, script: CodeXml, note: FileText,
};
const kinds = Object.entries(bookmarkKinds).map(([key, label]) => (
  <option key={key} value={key}>{label}</option>
));

async function send(url: string, init: RequestInit) {
  const response = await fetch(url, { cache: "no-store", ...init });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error || (response.status === 413 ? "Choose a file up to 4 MiB." : "Please try again."));
  }
  return response;
}

function BookmarkForm({ onSaved, onCancel }: { onSaved: () => void; onCancel: () => void }) {
  const [kind, setKind] = useState<BookmarkKind>("link");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const file = data.get("file");
    if (file && typeof file !== "string" && file.size > maxBookmarkBytes) {
      setError("Choose a file up to 4 MiB.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await send("/api/bookmarks", { method: "POST", body: data });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this bookmark.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className={styles.form}>
      <fieldset disabled={saving} className="grid min-w-0 gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
        <label>Type
          <select name="kind" value={kind} onChange={(event) => setKind(event.target.value as BookmarkKind)}>{kinds}</select>
        </label>
        <label>Title
          <input name="title" required maxLength={120} placeholder="A name to find it by" />
        </label>
        {needsUrl(kind) && (
          <label className="sm:col-span-2">{kind === "video" ? "YouTube or video URL" : "Web address"}
            <input name="url" required type="url" placeholder="https://" maxLength={2048} />
          </label>
        )}
        {needsFile(kind) && (
          <label className="min-w-0 sm:col-span-2">
            {bookmarkKinds[kind]} · {kind === "image" && "PNG, JPEG, GIF or WebP · "}Up to 4 MiB
            <input key={kind} name="file" type="file" required accept={kind === "image" ? "image/png,image/jpeg,image/webp,image/gif" : undefined} />
          </label>
        )}
        <label className="sm:col-span-2">
          {kind === "script" ? "Script" : kind === "note" ? "Note" : "Caption (optional)"}
          <textarea name="text" rows={kind === "script" ? 7 : 3} maxLength={maxBookmarkText}
            required={kind === "script" || kind === "note"} spellCheck={kind !== "script"}
            className={kind === "script" ? "font-mono" : ""} data-lenis-prevent />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="public" value="true" autoComplete="off" />
            Publish to the gallery
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className={styles.action}>Cancel</button>
            <button type="submit" className={styles.primary}>{saving ? "Saving…" : "Save bookmark"}</button>
          </div>
        </div>
      </fieldset>
      {error && <p className="mt-4" role="alert">{error}</p>}
    </form>
  );
}

function BookmarkText({ item }: { item: Bookmark }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const code = item.kind === "script";

  async function copy() {
    try {
      await navigator.clipboard.writeText(item.text);
      setMessage("Copied");
    } catch {
      setMessage("Select the text to copy it manually.");
    }
  }

  return (
    <>
      <button className={styles.action} onClick={() => dialog.current?.showModal()}>
        {code ? "View script" : item.kind === "note" ? "Read note" : "Read caption"}
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label={item.title} onClose={() => setMessage("")} data-lenis-prevent>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <button aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <pre className={code ? "font-mono" : "font-sans"}>{item.text}</pre>
        <button onClick={copy} className={styles.action}><Copy size={14} /> Copy</button>
        <span className="ml-3" role="status">{message}</span>
      </dialog>
    </>
  );
}

function BookmarkCard({ item, owner, onChange }: {
  item: Bookmark;
  owner: boolean;
  onChange: (item: Bookmark | null) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const Icon = icons[item.kind];
  const showReader = item.kind === "script" || item.kind === "note" || item.text.length > 100;
  const path = `/api/bookmarks/${item._id}`;
  const filePath = owner ? path + "?owner=1" : path;

  async function update(remove: boolean) {
    if (remove && !window.confirm(`Permanently delete “${item.title}”?`)) return;
    if (!remove && !item.public && !window.confirm(`Publish “${item.title}” to everyone in the gallery?`)) return;
    setBusy(true);
    setError("");
    try {
      await send(path, remove ? { method: "DELETE" } : {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ public: !item.public }),
      });
      onChange(remove ? null : { ...item, public: !item.public });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update this bookmark.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className={styles.card}>
      {item.file?.preview && (
        <a href={filePath} target="_blank" rel="noreferrer" className={styles.image}>
          <Image src={filePath} alt={item.title} fill unoptimized className={item.kind === "diagram" ? "object-contain object-center" : "object-cover object-center"} />
        </a>
      )}
      <div className="flex grow flex-col gap-3 p-5">
        <div className={styles.meta}>
          <span><Icon size={15} /> {bookmarkKinds[item.kind]}</span>
          {owner && <span>{item.public ? <Globe2 size={13} /> : <LockKeyhole size={13} />} {item.public ? "Public" : "Private"}</span>}
        </div>
        <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
        {item.text && <p className={item.kind === "script" ? styles.script : showReader ? styles.caption : undefined}>{item.text.slice(0, 320)}</p>}
        {item.file && <p className="text-xs">{item.file.name} · {Math.ceil(item.file.size / 1024)} KiB</p>}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
          {item.url && (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.action}>
              {item.kind === "video" ? "Watch on " : ""}{new URL(item.url).hostname} <ArrowUpRight size={15} />
            </a>
          )}
          {item.file && <a href={filePath} download={item.file.name} className={styles.action}><Download size={15} /> Download</a>}
          {showReader && <BookmarkText item={item} />}
        </div>
        {owner && (
          <div className={styles.controls}>
            <button disabled={busy} className={styles.action} onClick={() => update(false)}>
              {item.public ? "Make private" : "Publish"}
            </button>
            <button disabled={busy} className={styles.action} onClick={() => update(true)}>
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    </article>
  );
}

function Results({ owner, search, kind }: { owner: boolean; search: string; kind: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<Bookmark[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [page, setPage] = useState({ after: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (owner) params.set("owner", "1");
    if (kind) params.set("kind", kind);
    if (search) params.set("q", search);
    if (page.after) params.set("after", page.after);

    const load = async () => {
      try {
        const response = await send("/api/bookmarks?" + params, { signal: controller.signal });
        const data = await response.json();
        if (controller.signal.aborted) return;
        setItems((current) => [...current, ...data.items]);
        setNext(data.next);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(owner && err instanceof Error ? err.message : "The gallery is temporarily unavailable.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    const stop = observeNearViewport(container.current, load);
    return () => { controller.abort(); stop(); };
  }, [owner, search, kind, page]);

  function loadPage(after: string) {
    setLoading(true);
    setError("");
    setPage({ after });
  }

  return (
    <div ref={container} className="mt-5" aria-busy={loading}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <BookmarkCard key={item._id} item={item} owner={owner} onChange={(updated) => {
            setItems((current) => updated
              ? current.map((entry) => entry._id === item._id ? updated : entry)
              : current.filter((entry) => entry._id !== item._id));
          }} />
        ))}
      </div>
      {loading ? <p className={styles.empty} role="status">Loading bookmarks…</p> : error ? (
        <div className={styles.empty} role="status">
          {error} <button className={styles.action} onClick={() => loadPage(page.after)}>Try again</button>
        </div>
      ) : next ? (
        <button className={styles.more} onClick={() => loadPage(next)}>Show more</button>
      ) : !items.length && (
        <p className={styles.empty} role="status">
          <BookmarkIcon size={21} strokeWidth={1.5} aria-hidden />
          {search || kind ? "No bookmarks match these filters." : owner
            ? "Save your first bookmark to start your collection."
            : "No public bookmarks yet. I’ll share links, sketches and code here."}
        </p>
      )}
    </div>
  );
}

export default function Bookmarks({ owner = false }: { owner?: boolean }) {
  const [adding, setAdding] = useState(false);
  const [kind, setKind] = useState("");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 250);
    return () => clearTimeout(timer);
  }, [query]);

  function saved() {
    setAdding(false);
    setKind("");
    setQuery("");
    setSearch("");
    setRevision((count) => count + 1);
  }

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className={styles.gallery}>
      <div className={`w-full px-4 sm:px-8 lg:px-12 ${owner ? "py-8" : "py-16 sm:py-20"}`}>
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={styles.eyebrow}>{owner ? "Personal collection" : "From my bookmarks"}</p>
            <h2 id="gallery-heading" className="mt-2 font-editorial text-4xl sm:text-5xl">{owner ? "Bookmarks." : "Resource gallery."}</h2>
            {owner && <p className="mt-3">Saved privately unless you publish to the gallery.</p>}
          </div>
          {owner && !adding && (
            <button className={styles.primary} onClick={() => setAdding(true)}><BookmarkPlus size={17} /> Add bookmark</button>
          )}
        </header>
        {adding && <BookmarkForm onSaved={saved} onCancel={() => setAdding(false)} />}
        <div className={styles.filters}>
          <label>
            <Search size={16} aria-hidden />
            <input type="search" aria-label="Search bookmarks" maxLength={100} placeholder="Search bookmarks" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <select aria-label="Filter by bookmark type" value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="">All types</option>
            {kinds}
          </select>
        </div>
        <Results key={JSON.stringify([owner, search, kind, revision])} owner={owner} search={search} kind={kind} />
      </div>
    </section>
  );
}
