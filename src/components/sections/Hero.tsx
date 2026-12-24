"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, CalendarDays, ArrowRight, ThumbsUp, X } from "lucide-react";
import { motion } from "framer-motion";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { DURATION, EASE, scrollToTarget } from "@/lib/motion";
import AiDecryptHeading from "@/components/ui/AiDecryptHeading";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import WorkStatus from "@/components/ui/WorkStatus";
import { openBooking } from "@/lib/booking";
import { openContact } from "@/lib/contact-modal";

export default function Hero() {
  const { personal, copy } = usePortfolioContent();
  const heroRef = useRef<HTMLDivElement>(null);
  const [endorsementOpen, setEndorsementOpen] = useState(false);
  usePauseOffscreenAnimation(heroRef);

  useEffect(() => {
    if (!endorsementOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEndorsementOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [endorsementOpen]);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      // Check if hero intro already played in this session to respect user time [A03]
      const hasPlayed = typeof window !== "undefined" && sessionStorage.getItem("hero-intro-played");
      if (hasPlayed) {
        gsap.set([".hero-badge", ".hero-title-word", ".hero-subtitle", ".hero-cta-wrap", ".hero-scroll-btn"], {
          opacity: 1,
          y: 0,
        });
      } else {
        sessionStorage.setItem("hero-intro-played", "true");
      }

      const tl = gsap.timeline({
        defaults: { ease: EASE.out },
      });

      // 1. Badge entrance
      tl.from(".hero-badge", {
        y: -18,
        opacity: 0,
        duration: DURATION.base,
      })
      // 2. Heading: Cinematic word mask reveal
      .from(".hero-title-word", {
        y: "40%",
        opacity: 0,
        duration: DURATION.slow,
        stagger: 0.02,
        ease: EASE.outExtreme,
      }, "-=0.35")
      // 3. Subtitle: smooth rise
      .from(".hero-subtitle", {
        y: 8,
        opacity: 0,
        duration: 0.3,
      }, "-=0.55")
      // 4. CTA buttons & avatars row
      .from(".hero-cta-wrap", {
        y: 8,
        opacity: 0,
        duration: DURATION.base,
      }, "-=0.45")
      // 5. Scroll indicator
      .from(".hero-scroll-btn", {
        opacity: 0,
        y: 12,
        duration: 0.6,
      }, "-=0.2");

    },
    { scope: heroRef }
  );

  const scrollToAbout = () => {
    scrollToTarget(document.getElementById("beyond-the-code") || document.getElementById("about"));
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[640px] lg:min-h-[700px] xl:min-h-[740px] flex flex-col justify-between overflow-hidden bg-transparent"
    >
      {/* Main hero area */}
      <div className="relative z-10 flex-1 w-full flex flex-col lg:flex-row items-center justify-between pt-24 lg:pt-0">
        {/* LEFT COLUMN: Hero content */}
        <div className="relative z-10 w-full lg:w-[52%] xl:w-[50%] flex flex-col justify-center px-6 sm:px-12 lg:pl-16 xl:pl-20 lg:pr-4 py-8 lg:py-14 shrink-0">
          
          <div className="mb-5"><WorkStatus /></div>

          {/* Main Heading: Makro 1:1 display scale (matching 'Know your cash. Plan with AI.') */}
          <h1
            className="font-medium tracking-[-0.04em] leading-[1.04] text-heading mb-5 max-w-3xl text-[clamp(31px,10vw,70px)] lg:text-[min(5.5vw,76px)]"
            aria-label={`${personal.name}, ${personal.role}`}
          >
            {/* Server-rendered accessible identity heading for search engines and crawlers */}
            <span className="sr-only">
              {personal.name}, {personal.role}
            </span>
            <span aria-hidden="true" className="block">
              <div className="overflow-hidden whitespace-nowrap">
                <AiDecryptHeading
                  text={personal.heroLine1}
                  accentWords={["systems."]}
                  autoDecrypt={false}
                  showCursor={false}
                  className="flex-nowrap whitespace-nowrap"
                />
              </div>
              <div className="overflow-hidden whitespace-nowrap">
                <AiDecryptHeading
                  text={personal.heroLine2}
                  accentWords={["AI."]}
                  autoDecrypt={false}
                  showCursor={false}
                  className="flex-nowrap whitespace-nowrap"
                />
              </div>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            id="hero-subtitle"
            className="hero-subtitle text-subheading text-sm sm:text-base leading-relaxed max-w-lg mb-6"
          >
            {personal.subtitle}
          </p>

          {/* Booking and endorsements */}
          <div className="hero-cta-wrap flex max-w-[480px] flex-wrap items-center gap-2 sm:gap-3 mb-5">
            <button type="button" onClick={openBooking}
              className="inline-flex items-center gap-2 sm:gap-3 rounded-2xl bg-[#242426] py-1.5 pl-1.5 pr-3 sm:pr-5 text-sm sm:text-base font-medium text-white shadow-md transition hover:-translate-y-0.5">
              <span className="grid size-10 place-items-center rounded-xl bg-[#d9ff5c] text-[#141416]"><CalendarDays size={19} /></span>
              Book a meeting
            </button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setEndorsementOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-line bg-paper/80 px-3 sm:px-5 py-3.5 text-ink hover:bg-paper"
            >
              <span className="shrink-0">
                <ThumbsUp size={18} aria-hidden="true" />
              </span>
              <span className="font-medium text-sm">
                Endorse me
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setEndorsementOpen(true)}
              aria-label="Open sample endorsement preview"
              className="flex w-[280px] max-w-full items-center gap-3 overflow-hidden rounded-2xl border border-ink/10 bg-paper/75 px-3 py-2 text-left backdrop-blur-sm transition hover:bg-paper"
            >
              <span className="min-w-0 flex-1 overflow-hidden">
                <span className="animate-nuance-marquee gap-2" aria-hidden="true">
                  {[...copy.endorsementInitials, ...copy.endorsementInitials].map((initial, index) => (
                    <span
                      key={`${initial}-${index}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white bg-mint text-xs font-semibold text-ink"
                    >
                      {initial}
                    </span>
                  ))}
                </span>
              </span>
              <span className="shrink-0">
                <span className="block text-xs font-semibold text-heading">Endorsements</span>
                <span className="block text-[10px] text-muted">Sample profiles</span>
              </span>
              <ArrowRight size={14} className="shrink-0 text-muted" aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>

      {/* Anchor marker for DevPassCard initial position in Hero (lifted up into clean hero viewport) */}
      <div
        id="hero-devpass-anchor"
        className="absolute bottom-16 sm:bottom-24 md:bottom-28 lg:bottom-24 xl:bottom-28 left-[60%] xl:left-[57%] -translate-x-1/2 w-[220px] h-[330px] pointer-events-none opacity-0 z-30"
      />

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        className="hero-scroll-btn absolute bottom-4 left-24 hidden md:flex items-center gap-1.5 text-subheading hover:text-heading transition-colors border-0 bg-transparent cursor-pointer z-30"
      >
        <span className="text-[10px] font-mono tracking-wider">SCROLL</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 0.75 }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </button>

      {endorsementOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#141416]/55 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setEndorsementOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="endorsement-dialog-title"
            className="w-full max-w-md rounded-2xl border border-white/60 bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Endorsements</p>
                <h2 id="endorsement-dialog-title" className="mt-2 text-2xl font-semibold text-heading">No endorsements yet.</h2>
              </div>
              <button
                type="button"
                onClick={() => setEndorsementOpen(false)}
                className="rounded-full p-2 text-subheading transition hover:bg-black/5 hover:text-heading"
                aria-label="Close endorsements"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-copy">Would you like to be the first to endorse Sujal?</p>
            <div className="mt-6 rounded-2xl border border-line bg-paper/70 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Correspondence</p>
              <h3 className="mt-1 text-lg font-semibold text-heading">Get in touch.</h3>
              <p className="mt-1 text-sm leading-6 text-copy">Share an endorsement, an opportunity, or a note through the contact form.</p>
              <button type="button" onClick={() => { setEndorsementOpen(false); openContact(); }} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#242426] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
                Get in touch <ArrowRight size={15} />
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
