"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { BOOKING_URL } from "@/lib/site";

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("portfolio:booking-open", show);
    return () => window.removeEventListener("portfolio:booking-open", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  if (!open) return null;
  const bookingPath = new URL(BOOKING_URL).pathname.replace(/^\//, "");
  const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const embedUrl = `https://app.cal.com/${bookingPath}/embed?embed=&layout=month_view&theme=${theme}&embedType=inline`;

  return (
    <div className="fixed inset-0 z-[170] grid place-items-center bg-[#10151a]/75 p-3 backdrop-blur-md sm:p-6" onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="booking-title" className="flex h-[min(92dvh,860px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent"><CalendarDays size={17} aria-hidden="true" /></span>
            <div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Cal.com · 30 minutes</p><h2 id="booking-title" className="text-base font-semibold text-ink">Book a meeting</h2></div>
          </div>
          <button ref={closeButton} type="button" onClick={() => setOpen(false)} aria-label="Close booking window" className="rounded-full p-2 text-muted transition hover:bg-surface-card hover:text-ink"><X size={19} /></button>
        </header>
        <iframe src={embedUrl} title="Cal.com meeting booking calendar" className="min-h-0 flex-1 bg-[#111827]" allow="payment" />
      </section>
    </div>
  );
}
