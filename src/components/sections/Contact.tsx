"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { openBooking } from "@/lib/booking";
import { validateContactForm } from "@/lib/validation";
import { sendContactMessage } from "@/lib/contact-submit";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import {
  CalendarDays,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/GithubIcon";

/**
 * =========================================================================
 * SYSTEMATIC VINTAGE PARCHMENT CONTACT SECTION
 *
 * Clean, clear, uncluttered editorial layout on the horizontal parchment.
 * - Zero decorative fluff text that hides important elements
 * - Top-right butterfly is 100% unobstructed with generous clearance
 * - Systematic, modern form inputs with crisp contrast
 * - Refined dark-espresso action button
 * =========================================================================
 */

export default function Contact() {
  const { personal, media } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement>(null);
  usePauseOffscreenAnimation(sectionRef);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    hp: "", // Honeypot anti-spam
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Quick 1-click email copy
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot bot protection: silent pass
    if (formData.hp) {
      setStatus("success");
      return;
    }

    const validation = validateContactForm({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      hp: formData.hp,
    });

    if (!validation.valid) {
      const firstError = Object.values(validation.errors)[0] || "Please check your inputs.";
      setErrorMessage(firstError);
      return;
    }

    setErrorMessage("");
    setStatus("submitting");

    try {
      await sendContactMessage({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        hp: formData.hp,
      });
      setStatus("success");
    } catch (submissionError) {
      setStatus("error");
      setErrorMessage(submissionError instanceof Error
        ? submissionError.message
        : "Could not send your message. Please try again; your draft is still here.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden bg-gradient-to-b from-peach via-peach via-30% to-paper scroll-mt-24 text-[#2c1810]"
    >
      {/* Baby Astronaut Anchor: Starting position in the TOP-LEFT CORNER of the Contact section */}
      <div
        id="contact-astronaut-anchor"
        className="absolute left-4 sm:left-6 md:left-8 lg:left-10 top-12 sm:top-14 md:top-16 w-[150px] sm:w-[160px] h-[175px] sm:h-[190px] pointer-events-none opacity-0 z-30"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Wayfinding Header (Letterpress Stamp Reveal) */}
        <div className="relative mb-8 sm:mb-12 select-none text-center [perspective:800px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#8b5a2b]/20 bg-stone-50 shadow-xs mb-3"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8b5a2b] font-semibold">
              ✦ Correspondence ✦
            </span>
          </motion.div>
          <h2
            aria-label="Get in Touch"
            className="font-editorial text-4xl sm:text-5xl md:text-6xl text-umber tracking-tight leading-tight flex items-center justify-center gap-x-3"
          >
            {["Get", "in", "Touch"].map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 22, rotateX: 35, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* ========================================================
            THE HORIZONTAL VINTAGE PARCHMENT
            Deckle burned edges and perched butterfly on pure white canvas.
            Natural edge-contour drop-shadow only (no fake rectangular box blobs).
            ======================================================== */}
        <div className="group relative mx-auto w-full max-w-[960px] lg:max-w-[1020px] transition-all duration-500 ease-out hover:-translate-y-2.5 hover:rotate-[0.35deg]">

          {/* Layer 1: The transparent deckle-edged parchment image with natural edge-contour drop-shadow */}
          <div
            className="absolute inset-0 pointer-events-none select-none transition-all duration-500 filter drop-shadow-[0_4px_12px_rgba(30,15,8,0.18)] drop-shadow-[0_16px_32px_rgba(30,15,8,0.16)] drop-shadow-[0_32px_60px_rgba(30,15,8,0.12)] group-hover:drop-shadow-[0_8px_18px_rgba(30,15,8,0.22)] group-hover:drop-shadow-[0_24px_45px_rgba(30,15,8,0.20)] group-hover:drop-shadow-[0_45px_75px_rgba(30,15,8,0.16)]"
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={media.contactBackground}
              alt="Vintage parchment"
              className="w-full h-full object-fill transition-transform duration-500 group-hover:scale-[1.008]"
            />
          </div>

          {/* Layer 2: Inner Content (Clean, systematic 2-column layout with authentic tall page sizing) */}
          <div className="relative z-10 px-8 sm:px-12 md:px-14 lg:px-16 py-12 sm:py-16 lg:py-18 min-h-[520px] sm:min-h-[560px] lg:min-h-[590px] flex flex-col justify-between text-[#2c1810]">

            <AnimatePresence mode="wait">
              {status === "success" ? (
                /* ==================== SUCCESS STATE ==================== */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="py-12 sm:py-16 text-center space-y-4 max-w-md mx-auto"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#2c1810] text-[#FAF7F2] flex items-center justify-center shadow-md">
                    <CheckCircle2 size={24} />
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-editorial text-2xl sm:text-3xl text-[#2c1810]">
                      Message Dispatched
                    </h4>
                    <p className="text-sm text-[#5c371e]/85 leading-relaxed">
                      Thank you, <span className="font-semibold text-[#2c1810]">{formData.name}</span>. Your words have reached my desk. I shall reply to{" "}
                      <span className="font-medium underline decoration-[#2c1810]/30">{formData.email}</span> shortly.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({ name: "", email: "", message: "", hp: "" });
                        setStatus("idle");
                      }}
                      className="text-xs font-mono uppercase tracking-wider text-[#5c371e] hover:text-[#2c1810] underline underline-offset-4 cursor-pointer"
                    >
                      ← Send Another Note
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* ==================== SYSTEMATIC 2-COLUMN LAYOUT ==================== */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                  {/* LEFT COLUMN: Editorial Heading & Direct Connect Links */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6 pt-2">
                    <div className="space-y-3">
                      <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-[#2c1810] tracking-tight leading-[1.1]">
                        Let&apos;s Connect.
                      </h3>
                      <p className="text-sm sm:text-base text-[#5c371e]/85 leading-relaxed max-w-sm">
                        Have an opportunity, an ambitious collaboration, or a quick question? Drop a message and let&apos;s discuss.
                      </p>
                      <button type="button" onClick={openBooking}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#2c1810] px-4 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#1a0e0a]">
                        <CalendarDays size={16} /> Schedule a meeting · 30 min <ArrowUpRight size={14} />
                      </button>
                    </div>

                    {/* Direct Contact Anchors */}
                    <div className="space-y-3 pt-3 border-t border-[#5c371e]/20">
                      {/* 1-Click Copy Email */}
                      <div>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/55 hover:bg-white/85 border border-[#5c371e]/20 text-[#2c1810] font-mono text-xs transition-colors cursor-pointer group shadow-xs"
                          title="Click to copy email address"
                        >
                          <Mail size={13} className="text-[#8b5a2b]" />
                          <span>{personal.email}</span>
                          {copied ? (
                            <span className="text-[10px] text-emerald-800 font-bold flex items-center gap-0.5 ml-1">
                              <Check size={11} className="text-emerald-700" /> Copied
                            </span>
                          ) : (
                            <Copy size={11} className="opacity-40 group-hover:opacity-100 transition-opacity ml-1" />
                          )}
                        </button>
                      </div>

                      {/* Social & Location Badges */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5c371e]">
                        {personal.linkedin && (
                          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/45 hover:bg-white/75 border border-[#5c371e]/15 text-[#2c1810] transition-colors shadow-2xs">
                            <LinkedinIcon size={12} /><span>LinkedIn</span><ArrowUpRight size={10} />
                          </a>
                        )}
                        {personal.github && (
                          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/45 hover:bg-white/75 border border-[#5c371e]/15 text-[#2c1810] transition-colors shadow-2xs">
                            <GithubIcon size={12} /><span>GitHub</span><ArrowUpRight size={10} />
                          </a>
                        )}

                        <div className="inline-flex items-center gap-1 text-[#5c371e]/80 text-[11px] px-2 py-1">
                          <MapPin size={11} className="text-[#8b5a2b]" />
                          <span>{personal.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Systematic Clean Form
                      pt-16 sm:pt-20 lg:pt-24 guarantees the top-right butterfly is completely unobstructed! */}
                  <div className="lg:col-span-7 pt-4 sm:pt-8 lg:pt-20 pr-0 sm:pr-4 lg:pr-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Honeypot field for bot protection */}
                      <input
                        type="text"
                        name="_bot_trap"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.hp}
                        onChange={(e) => setFormData({ ...formData, hp: e.target.value })}
                        className="absolute opacity-0 pointer-events-none -z-50 h-0 w-0"
                        aria-hidden="true"
                      />

                      {/* Two-Column Grid: Name & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        
                        {/* Field 1: Name */}
                        <div className="space-y-1">
                          <label
                            htmlFor="parchment-name"
                            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5c371e]"
                          >
                            Your Name
                          </label>
                          <input
                            id="parchment-name"
                            type="text"
                            required
                            maxLength={100}
                            placeholder="Alex Rivera"
                            value={formData.name}
                            onChange={(e) => {
                              setFormData({ ...formData, name: e.target.value });
                              if (status === "error") setStatus("idle");
                              setErrorMessage("");
                            }}
                            className="w-full px-3.5 py-2 rounded-xl bg-white/55 hover:bg-white/75 focus:bg-white/95 border border-[#5c371e]/25 focus:border-[#2c1810] outline-none text-sm text-[#2c1810] placeholder-[#5c371e]/40 transition-all shadow-2xs"
                          />
                        </div>

                        {/* Field 2: Email */}
                        <div className="space-y-1">
                          <label
                            htmlFor="parchment-email"
                            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5c371e]"
                          >
                            Your Email
                          </label>
                          <input
                            id="parchment-email"
                            type="email"
                            required
                            maxLength={120}
                            placeholder="alex@example.com"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (status === "error") setStatus("idle");
                              setErrorMessage("");
                            }}
                            className="w-full px-3.5 py-2 rounded-xl bg-white/55 hover:bg-white/75 focus:bg-white/95 border border-[#5c371e]/25 focus:border-[#2c1810] outline-none text-sm text-[#2c1810] placeholder-[#5c371e]/40 transition-all shadow-2xs"
                          />
                        </div>

                      </div>

                      {/* Field 3: Message */}
                      <div className="space-y-1">
                        <label
                          htmlFor="parchment-message"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5c371e]"
                        >
                          Message
                        </label>
                        <textarea
                          id="parchment-message"
                          required
                          maxLength={2000}
                          rows={3}
                          placeholder="Tell me about your project, idea, or questions..."
                          value={formData.message}
                          onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            if (status === "error") setStatus("idle");
                            setErrorMessage("");
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/55 hover:bg-white/75 focus:bg-white/95 border border-[#5c371e]/25 focus:border-[#2c1810] outline-none text-sm text-[#2c1810] placeholder-[#5c371e]/40 transition-all shadow-2xs resize-none leading-relaxed"
                        />
                      </div>

                      {/* Error message keeps contact on the site when delivery needs a retry. */}
                      {errorMessage && (
                        <div role="alert" className="space-y-2 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-[#2c1810]">
                          <p className="font-mono text-xs text-amber-900 leading-relaxed">{errorMessage}</p>
                          <p className="text-xs text-amber-900/80">Your message is still in the form. Please submit it again or use LinkedIn.</p>
                        </div>
                      )}

                      {/* Systematic Action Button */}
                      <div className="pt-1 flex items-center justify-start">
                        <motion.button
                          type="submit"
                          disabled={status === "submitting"}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#2c1810] hover:bg-[#1a0e0a] text-[#FAF7F2] font-medium text-sm tracking-wide shadow-[0_4px_14px_rgba(44,24,16,0.22)] hover:shadow-[0_6px_20px_rgba(44,24,16,0.3)] transition-all cursor-pointer disabled:opacity-50 select-none"
                        >
                          {status === "submitting" ? (
                            <>
                              <Loader2 size={14} className="animate-spin text-[#FAF7F2]" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send size={13} className="text-[#FAF7F2]/90 group-hover:translate-x-0.5 transition-transform" />
                              <span>Send Message</span>
                            </>
                          )}
                        </motion.button>
                      </div>

                    </form>
                  </div>

                </div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
