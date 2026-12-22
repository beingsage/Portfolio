"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Link from "next/link";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { scrollToTarget } from "@/lib/motion";
import { useActiveSection } from "@/lib/useActiveSection";
import { openContact } from "@/lib/contact-modal";
import { FileDown, X } from "lucide-react";

const SECTION_TO_NAV_MAP: Record<string, string> = {
  home: "home",
  "beyond-the-code": "beyond-the-code",
  about: "about",
  credentials: "credentials",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  github: "github",
  contact: "contact",
};

export default function Navbar() {
  const { navLinks, personal, media } = usePortfolioContent();
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const observedSection = useActiveSection();
  const [manualOverride, setManualOverride] = useState<string | null>(null);
  const scrolledRef = useRef(false);
  const resumeCloseRef = useRef<HTMLButtonElement>(null);

  const activeSection = manualOverride ?? (SECTION_TO_NAV_MAP[observedSection] || observedSection);

  // Clear manual click override once the shared observer catches up
  useEffect(() => {
    if (!manualOverride) return;
    const mapped = SECTION_TO_NAV_MAP[observedSection] || observedSection;
    if (mapped === manualOverride) {
      const id = window.requestAnimationFrame(() => setManualOverride(null));
      return () => window.cancelAnimationFrame(id);
    }
  }, [observedSection, manualOverride]);

  useEffect(() => {
    if (!resumeOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    resumeCloseRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [resumeOpen]);

  useEffect(() => {
    let frame = 0;

    const updateScrolled = () => {
      const nextScrolled = window.scrollY > 20;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScrolled();
      });
    };

    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updateScrolled();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    if (id === "contact") {
      openContact();
      return;
    }
    const mappedId = SECTION_TO_NAV_MAP[id] || id;
    setManualOverride(mappedId);

    scrollToTarget(id);
  };

  return (
    <>
      <motion.header
        layout
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98], layout: { type: "spring", stiffness: 280, damping: 30 } }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "py-3"
            : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl px-3 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "bg-hero/80 backdrop-blur-xl border border-line shadow-lg shadow-[#24242208]"
              : "bg-transparent"
          }`}
          style={{ paddingBlock: scrolled ? "10px" : 0 }}
        >
          {/* Brand Logo */}
          <Link
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="flex shrink-0 items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface-card shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Image src={media.logo} alt={personal.name} fill sizes="32px" className="object-cover object-center" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-heading leading-none group-hover:text-ink transition-colors">
                {personal.name}
              </span>
              <span className="font-mono text-[10px] text-subheading leading-none mt-1">
                {personal.role}
              </span>
            </div>
          </Link>

          {/* Every portfolio section is available directly in the horizontal navigation. */}
          <nav className="order-3 flex w-full min-w-0 flex-nowrap items-center gap-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:order-2 lg:w-auto lg:flex-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-medium transition-all duration-200 select-none sm:px-2.5 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-heading"
                    : "text-subheading hover:text-ink"
                }`}
              >
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-mint rounded-full -z-0"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* CTA, resume, and theme controls */}
          <div className="order-2 ml-auto flex shrink-0 items-center gap-1.5 lg:order-3 lg:ml-0 lg:gap-2.5">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper/80 px-3.5 py-2 text-xs font-semibold text-heading transition hover:border-ink sm:inline-flex"
            >
              <FileDown size={13} /> Resume
            </button>
            <motion.button
              type="button"
              onClick={() => handleNavClick("#contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border-0 bg-[#242426] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#1b1b1d] cursor-pointer sm:px-4 sm:text-xs"
            >
              Get in touch →
            </motion.button>
            <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            </div>
          </div>
        </div>
      </motion.header>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setResumeOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-viewer-title"
            className="flex h-[min(92dvh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-paper shadow-2xl"
          >
            <header className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-3 sm:px-6">
              <h2 id="resume-viewer-title" className="font-semibold text-ink">Sujal Srivastava · Resume</h2>
              <div className="flex items-center gap-2">
                <a
                  href={media.resumePdf}
                  download={media.resumePdf.split("/").at(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#26352A] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1E2820]"
                >
                  <FileDown size={14} /> Download
                </a>
                <button
                  ref={resumeCloseRef}
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="rounded-full p-2 text-ink transition hover:bg-card"
                  aria-label="Close resume viewer"
                >
                  <X size={18} />
                </button>
              </div>
            </header>
            <iframe
              src={`${media.resumePdf}#view=FitH`}
              title="Sujal Srivastava resume"
              className="min-h-0 flex-1 bg-[#f3f4f6]"
            />
          </section>
        </div>
      )}
    </>
  );
}
