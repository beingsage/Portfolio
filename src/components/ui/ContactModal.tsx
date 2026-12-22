"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Send, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/GithubIcon";
import { CONTACT_OPEN_EVENT } from "@/lib/contact-modal";
import { openBooking } from "@/lib/booking";
import { sendContactMessage } from "@/lib/contact-submit";
import { validateContactForm } from "@/lib/validation";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

type FormState = { name: string; email: string; message: string; hp: string };
const emptyForm: FormState = { name: "", email: "", message: "", hp: "" };

export default function ContactModal() {
  const { personal, media, copy } = usePortfolioContent();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CONTACT_OPEN_EVENT, show);
    return () => window.removeEventListener(CONTACT_OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Email could not be copied in this browser.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setError(Object.values(validation.errors)[0] ?? "Please check the message fields.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await sendContactMessage(form);
      setStatus("sent");
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "Could not send your message. Please try again.");
    }
  }

  function updateForm(next: FormState) {
    setForm(next);
    setError("");
    if (status === "error") setStatus("idle");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[180] grid place-items-center overflow-y-auto bg-[#211611]/65 p-2 backdrop-blur-sm sm:p-5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
        >
          <motion.section
            role="dialog" aria-modal="true" aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-[1120px] rounded-3xl bg-[#faf7f2]/95 px-3 pb-4 pt-6 shadow-2xl sm:px-6 sm:pb-6 sm:pt-7 lg:px-10"
          >
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close contact form" className="absolute right-4 top-4 z-20 rounded-full border border-[#5c371e]/15 bg-white/70 p-2 text-[#5c371e] transition hover:bg-white"><X size={18} /></button>
            <header className="mb-3 text-center text-[#2c1810]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8b5a2b]/20 bg-white/55 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8b5a2b]">✦ Correspondence ✦</span>
              <h2 id="contact-modal-title" className="mt-2 font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">Get in Touch</h2>
            </header>

            <div className="group relative isolate mx-auto min-h-[600px] w-full max-w-[1020px] text-[#2c1810] sm:min-h-[560px]">
              <Image src={media.contactBackground} alt="" fill priority sizes="(max-width: 1020px) 96vw, 1020px" className="pointer-events-none select-none object-fill drop-shadow-[0_18px_30px_rgba(30,15,8,0.18)]" />
              <div className="relative z-10 grid min-h-[600px] grid-cols-1 content-center gap-6 px-8 pb-10 pt-14 sm:min-h-[560px] sm:px-12 sm:pb-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:pb-16 lg:pt-[5.5rem]">
                {status === "sent" ? (
                  <div className="py-12 text-center sm:col-span-12">
                    <CheckCircle2 size={36} className="mx-auto text-emerald-800" />
                    <h3 className="mt-4 font-editorial text-3xl">Message Dispatched</h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#5c371e]">Thank you, {form.name}. I&apos;ll reply to {form.email} soon.</p>
                    <button type="button" onClick={() => { setForm(emptyForm); setStatus("idle"); setError(""); }} className="mt-5 font-mono text-xs uppercase tracking-wider text-[#5c371e] underline underline-offset-4">Send another note</button>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                      <div>
                        <h3 className="font-editorial text-3xl leading-tight sm:text-4xl">{copy.contactModalHeading}</h3>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-[#5c371e]/90">{copy.contactModalDescription}</p>
                        <button type="button" onClick={openBooking} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#2c1810] px-4 py-2.5 text-sm font-medium text-[#faf7f2] transition hover:bg-[#1a0e0a]"><CalendarDays size={15} /> Schedule a meeting <ArrowUpRight size={13} /></button>
                      </div>
                      <div className="space-y-3 border-t border-[#5c371e]/20 pt-4">
                        <button type="button" onClick={copyEmail} className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[#5c371e]/20 bg-white/60 px-3 py-2 font-mono text-[11px] text-[#2c1810] shadow-sm transition hover:bg-white sm:text-xs"><Mail size={13} className="shrink-0 text-[#8b5a2b]" /><span className="truncate">{personal.email}</span>{copied ? <Check size={13} className="shrink-0 text-emerald-800" /> : <Copy size={12} className="shrink-0 opacity-50" />}</button>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#5c371e]">
                          {personal.linkedin && <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#5c371e]/15 bg-white/55 px-2.5 py-1.5 text-[#2c1810] transition hover:bg-white"><LinkedinIcon size={12} /> LinkedIn <ArrowUpRight size={10} /></a>}
                          {personal.github && <a href={personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#5c371e]/15 bg-white/55 px-2.5 py-1.5 text-[#2c1810] transition hover:bg-white"><GithubIcon size={12} /> GitHub <ArrowUpRight size={10} /></a>}
                          <span className="inline-flex items-center gap-1 px-1.5"><MapPin size={11} /> {personal.location}</span>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={submit} className="space-y-3.5 lg:col-span-7">
                      <input type="text" tabIndex={-1} autoComplete="off" value={form.hp} onChange={(event) => updateForm({ ...form, hp: event.target.value })} className="absolute -left-[10000px] h-px w-px opacity-0" aria-hidden="true" />
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <label htmlFor="correspondence-name" className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5c371e]">Your name
                          <input id="correspondence-name" required autoComplete="name" maxLength={100} placeholder="Alex Rivera" value={form.name} onChange={(event) => updateForm({ ...form, name: event.target.value })} className="mt-1 w-full rounded-xl border border-[#5c371e]/25 bg-white/60 px-3.5 py-2.5 font-sans text-sm normal-case tracking-normal text-[#2c1810] outline-none transition placeholder:text-[#5c371e]/40 focus:border-[#2c1810] focus:bg-white/90" />
                        </label>
                        <label htmlFor="correspondence-email" className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5c371e]">Your email
                          <input id="correspondence-email" required type="email" autoComplete="email" maxLength={120} placeholder="alex@example.com" value={form.email} onChange={(event) => updateForm({ ...form, email: event.target.value })} className="mt-1 w-full rounded-xl border border-[#5c371e]/25 bg-white/60 px-3.5 py-2.5 font-sans text-sm normal-case tracking-normal text-[#2c1810] outline-none transition placeholder:text-[#5c371e]/40 focus:border-[#2c1810] focus:bg-white/90" />
                        </label>
                      </div>
                      <label htmlFor="correspondence-message" className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5c371e]">Message
                        <textarea id="correspondence-message" required maxLength={2000} rows={4} placeholder="Tell me about your project, idea, or questions..." value={form.message} onChange={(event) => updateForm({ ...form, message: event.target.value })} className="mt-1 w-full resize-none rounded-xl border border-[#5c371e]/25 bg-white/60 px-3.5 py-2.5 font-sans text-sm normal-case tracking-normal text-[#2c1810] outline-none transition placeholder:text-[#5c371e]/40 focus:border-[#2c1810] focus:bg-white/90" />
                      </label>
                      {error && <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50/90 p-3 text-xs leading-5 text-amber-950">{error}</p>}
                      <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-xl bg-[#2c1810] px-5 py-2.5 text-sm font-medium tracking-wide text-[#faf7f2] shadow-md transition hover:bg-[#1a0e0a] disabled:opacity-60">{status === "sending" ? <><Loader2 size={14} className="animate-spin" /> Sending…</> : <><Send size={13} /> Send Message</>}</button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
