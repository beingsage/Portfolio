"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Map, Palette, X } from "lucide-react";
import { destinations, welcome, type Announcement as AnnouncementContent } from "@/lib/announcement";
import { openBooking } from "@/lib/booking";
import { scrollToTarget } from "@/lib/motion";
import { workHours, workStatus } from "@/lib/schedule";

export default function Announcement() {
  const [content, setContent] = useState<AnnouncementContent>(welcome);
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<ReturnType<typeof workStatus>>();
  const [exitTarget, setExitTarget] = useState({ x: 0, y: 0 });
  const closeButton = useRef<HTMLButtonElement>(null);

  const closeAnnouncement = useCallback(() => {
    const launcher = document.getElementById("karma-chat-button");
    if (launcher) {
      const bounds = launcher.getBoundingClientRect();
      setExitTarget({
        x: bounds.left + bounds.width / 2 - window.innerWidth / 2,
        y: bounds.top + bounds.height / 2 - window.innerHeight / 2,
      });
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/announcement", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Announcement request failed: ${response.status}`);
        const next = await response.json() as AnnouncementContent;
        setContent(next);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.error("Unable to load the current announcement.", error);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const update = () => setStatus(workStatus(new Date()));
    const initial = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") closeAnnouncement(); };
    const dismiss = window.setTimeout(() => closeAnnouncement(), 12_000);
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(dismiss);
      window.removeEventListener("keydown", escape);
    };
  }, [closeAnnouncement, open]);

  function afterClose(action: () => void) {
    closeAnnouncement();
    window.setTimeout(action, 420);
  }

  const meeting = content.target === "meeting";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[160] grid place-items-center overflow-y-auto bg-[#10151a]/75 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42 } }}
          onClick={(event) => { if (event.target === event.currentTarget) closeAnnouncement(); }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0.15, scale: 0.08, x: exitTarget.x, y: exitTarget.y, transition: { duration: 0.42, ease: "easeIn" } }}
            className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-paper text-ink shadow-[0_32px_120px_rgba(0,0,0,0.5)] md:min-h-[min(620px,82dvh)] md:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-12">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Karma · What&apos;s new</span>
                <button ref={closeButton} type="button" onClick={closeAnnouncement} className="rounded-full p-2 text-muted transition hover:bg-surface-card hover:text-ink" aria-label="Dismiss announcement"><X size={18} /></button>
              </div>
              <div className="py-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">A note from Sujal</p>
                <h2 id="announcement-title" className="mt-3 font-editorial text-4xl leading-tight sm:text-5xl">{content.title}</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">{content.message}</p>
                {meeting ? (
                  <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition hover:opacity-80" onClick={() => afterClose(openBooking)}>
                    {destinations[content.target]} <ArrowUpRight size={16} />
                  </button>
                ) : (
                  <a className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition hover:opacity-80" href={`#${content.target}`} onClick={(event) => {
                    event.preventDefault();
                    afterClose(() => scrollToTarget(content.target));
                  }}>
                    {destinations[content.target]} <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
              <div className="border-t border-line pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[11px] text-muted" aria-live="polite">
                    <span className={`size-2 rounded-full ${status?.working ? "bg-emerald-500" : "bg-amber-500"}`} />
                    <span><strong className="text-ink">{status ? (status.working ? "Working" : "Idle") : "Status"}</strong> · {workHours}</span>
                  </span>
                  <button type="button" onClick={() => afterClose(() => window.dispatchEvent(new Event("portfolio:theme-chooser")))} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[11px] font-semibold text-ink transition hover:bg-surface-card">
                    <Palette size={13} aria-hidden="true" /> Theme
                  </button>
                </div>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => afterClose(() => scrollToTarget("map"))} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-2 text-[11px] font-medium text-copy transition hover:bg-surface-card"><Map size={13} aria-hidden="true" /> My map</button>
                  <button type="button" onClick={() => afterClose(openBooking)} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-2 text-[11px] font-medium text-copy transition hover:bg-surface-card"><CalendarDays size={13} aria-hidden="true" /> Meet me</button>
                </div>
              </div>
            </div>
            <div className="relative min-h-56 overflow-hidden bg-[#16191b] md:min-h-full">
              {content.mediaType === "video" ? (
                <video className="absolute inset-0 size-full object-cover" src={content.mediaUrl} autoPlay muted loop playsInline controls aria-label="Announcement video" />
              ) : (
                <Image src={content.mediaUrl} alt="Announcement artwork" fill unoptimized sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
              )}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" aria-hidden="true" />
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
