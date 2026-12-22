"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Map, Palette, X } from "lucide-react";
import { destinations, welcome } from "@/lib/announcement";
import { openBooking } from "@/lib/booking";
import { scrollToTarget } from "@/lib/motion";
import { workHours, workStatus } from "@/lib/schedule";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

export default function Announcement() {
  const { media } = usePortfolioContent();
  const [content, setContent] = useState<typeof welcome>();
  const [open, setOpen] = useState(true);
  const [automatic, setAutomatic] = useState(true);
  const [status, setStatus] = useState<ReturnType<typeof workStatus>>();

  useEffect(() => {
    const update = () => setStatus(workStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/announcement", { signal: controller.signal })
      .then(res => res.ok ? res.json() : welcome)
      .then(setContent).catch(() => { if (!controller.signal.aborted) setContent(welcome); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!content || !open) return;
    const dismiss = () => setOpen(false);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") dismiss(); };
    const timer = automatic ? window.setTimeout(dismiss, 8500) : undefined;
    window.addEventListener("keydown", escape);
    window.addEventListener("scroll", dismiss, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", dismiss);
    };
  }, [automatic, content, open]);

  if (!content) return null;

  const meeting = content.target === "meeting";
  return (
    <aside className="announcement" aria-label="Announcements">
      <div className="announcement-bubble" id="announcement-content" inert={!open}
        onMouseEnter={() => setAutomatic(false)} onFocus={() => setAutomatic(false)}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono uppercase text-[10px] tracking-[0.18em] text-muted">What’s new</span>
          <button type="button" onClick={() => setOpen(false)} className="-m-2 rounded-full p-2 hover:bg-ink/10" aria-label="Dismiss announcement"><X size={16} /></button>
        </div>
        <h2 className="mt-1 text-lg leading-tight font-semibold tracking-tight">{content.title}</h2>
        <p className="mt-1 text-sm leading-5 text-muted">{content.message}</p>
        {meeting ? (
          <button type="button" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline" onClick={() => { setOpen(false); openBooking(); }}>
            {destinations[content.target]} <ArrowUpRight size={15} />
          </button>
        ) : (
          <a className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline" href={`#${content.target}`} onClick={event => { event.preventDefault(); setOpen(false); scrollToTarget(content.target); }}>
            {destinations[content.target]} <ArrowUpRight size={15} />
          </a>
        )}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className="inline-flex items-center gap-2 text-[11px] text-muted" aria-live="polite">
            <span className={`size-2 rounded-full ${status?.working ? "bg-emerald-500" : "bg-amber-500"}`} />
            <span><strong className="text-ink">{status ? (status.working ? "Working" : "Idle") : "Status"}</strong> · {workHours}</span>
          </span>
          <button type="button" onClick={() => window.dispatchEvent(new Event("portfolio:theme-chooser"))} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-surface-card">
            <Palette size={12} aria-hidden="true" /> Theme
          </button>
        </div>
        <div className="mt-2 flex gap-2">
          <button type="button" onClick={() => { setOpen(false); scrollToTarget("map"); }} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1.5 text-[11px] font-medium text-copy transition hover:bg-surface-card"><Map size={12} aria-hidden="true" /> My map</button>
          <button type="button" onClick={openBooking} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1.5 text-[11px] font-medium text-copy transition hover:bg-surface-card"><CalendarDays size={12} aria-hidden="true" /> Meet me</button>
        </div>
      </div>
      <button type="button" className="mascot relative" aria-label={`${status?.working ? "Working" : "Idle"} — ${open ? "minimize" : "open"} mascot panel`}
        title={`${status?.working ? "Working" : "Idle"} · ${workHours}`}
        aria-controls="announcement-content" aria-expanded={open}
        onClick={() => { setAutomatic(false); setOpen(!open); }}>
        <Image src={media.devPassImage} alt="" width={64} height={64} />
        <span aria-hidden="true" className={`absolute bottom-0 right-0 size-3 rounded-full border-2 border-[#242426] ${status?.working ? "bg-emerald-400" : "bg-amber-400"}`} />
      </button>
    </aside>
  );
}
