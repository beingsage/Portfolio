"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, LoaderCircle, Send, X } from "lucide-react";
import { openContact } from "@/lib/contact-modal";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

type ChatMessage = { role: "user" | "assistant"; content: string };

const welcome: ChatMessage = {
  role: "assistant",
  content: "Hey! I’m Sujal’s AI guide. Ask me about his projects, experience, education, or skills.",
};

const suggestions = [
  "What is Sujal building?",
  "Tell me about his agent work",
  "How can I get in touch?",
];

export default function MascotChat() {
  const { media } = usePortfolioContent();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending, open]);

  async function send(text = draft) {
    const content = text.trim();
    if (!content || sending) return;
    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/mascot-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      const result = await response.json().catch(() => ({})) as { message?: string; error?: string };
      if (!response.ok || !result.message) throw new Error(result.error || "The AI guide is unavailable right now.");
      setMessages((current) => [...current, { role: "assistant", content: result.message! }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "The AI guide is unavailable right now.");
    } finally {
      setSending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send();
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Sujal's AI mascot chat"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[5.25rem] left-3 z-[125] flex h-[min(620px,calc(100dvh-7rem))] w-[min(390px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-line bg-paper text-ink shadow-[0_24px_80px_rgba(0,0,0,0.32)] sm:bottom-6 sm:left-6"
          >
            <header className="flex shrink-0 items-center gap-3 border-b border-line bg-surface px-4 py-3.5">
              <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-card shadow-sm"><Image src={media.mascotImage} alt="" fill sizes="44px" className="object-contain object-center p-0.5" /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-heading">Sujal&apos;s AI guide</p><p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted"><span className="size-1.5 rounded-full bg-emerald-500" />Ask about work and projects</p></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close AI chat" className="rounded-full p-2 text-muted transition hover:bg-paper hover:text-ink"><X size={17} /></button>
            </header>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-soft/50 via-surface to-surface p-4" aria-live="polite">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${message.role === "user" ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md border border-line bg-paper text-copy shadow-sm"}`}>{message.content}</p>
                </div>
              ))}
              {messages.length === 1 && !sending && <div className="flex flex-wrap gap-2 pt-1">{suggestions.map((question) => <button key={question} type="button" onClick={() => void send(question)} className="rounded-full border border-line bg-paper px-3 py-2 text-left text-[11px] text-copy transition hover:border-accent hover:text-ink">{question}</button>)}</div>}
              {sending && <div className="flex items-center gap-2 text-xs text-muted"><LoaderCircle size={14} className="animate-spin" /> Thinking…</div>}
              {error && <div role="alert" className="rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-950">{error}{error.includes("AI mascot is not configured") && <button type="button" onClick={() => { setOpen(false); openContact(); }} className="mt-1 flex items-center gap-1 font-semibold underline underline-offset-2">Contact Sujal <ArrowUpRight size={12} /></button>}</div>}
              <div ref={bottomRef} />
            </div>

            <form onSubmit={submit} className="flex shrink-0 items-center gap-2 border-t border-line bg-paper p-3">
              <label htmlFor="mascot-chat-input" className="sr-only">Ask Sujal&apos;s AI guide</label>
              <input ref={inputRef} id="mascot-chat-input" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={900} placeholder="Ask a question…" className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent" />
              <button type="submit" disabled={!draft.trim() || sending} aria-label="Send message" className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition hover:opacity-80 disabled:cursor-default disabled:opacity-40"><Send size={16} /></button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }}
        aria-label={open ? "Close Sujal's AI mascot chat" : "Chat with Sujal's AI mascot"}
        aria-expanded={open}
        className="fixed bottom-4 left-4 z-[120] flex items-center gap-2.5 rounded-full border border-line bg-paper/95 py-1.5 pl-1.5 pr-4 text-ink shadow-xl backdrop-blur-md transition hover:border-accent sm:bottom-6 sm:left-6"
      >
        <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-surface"><Image src={media.mascotImage} alt="" fill sizes="44px" className="object-contain object-center p-0.5" /></span>
        <span className="text-left"><span className="block text-xs font-semibold">AI guide</span><span className="mt-0.5 block text-[10px] text-muted">Ask about Sujal</span></span>
      </motion.button>
    </>
  );
}
