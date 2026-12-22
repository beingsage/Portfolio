"use client";

import Link from "next/link";
import VisitPreferences from "@/components/ui/VisitPreferences";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Hash } from "lucide-react";
import AstronautSocialCard from "@/components/ui/AstronautSocialCard";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { scrollToTarget } from "@/lib/motion";
import { openContact } from "@/lib/contact-modal";

const LittlestTokyoModel = dynamic(
  () => import("@/components/ui/LittlestTokyoModel"),
  { ssr: false }
);

export default function Footer() {
  const { personal, copy } = usePortfolioContent();
  const footerLinks = {
    Index: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
    ],
    Connect: [
      ...(personal.github ? [{ label: "GitHub", href: personal.github, external: true }] : []),
      ...(personal.linkedin ? [{ label: "LinkedIn", href: personal.linkedin, external: true }] : []),
      ...(personal.hashnode ? [{ label: "Hashnode", href: personal.hashnode, external: true }] : []),
      { label: copy.footerContactLink, href: "#contact" },
    ],
    Work: [
      { label: "My map", href: "#map" },
      { label: "Gallery", href: "#gallery" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
  };

  const socialLinks = [
    { label: "GitHub", href: personal.github, icon: <GithubIcon size={15} /> },
    ...(personal.linkedin ? [{ label: "LinkedIn", href: personal.linkedin, icon: <span className="text-xs font-bold">in</span> }] : []),
    ...(personal.hashnode ? [{ label: "Hashnode", href: personal.hashnode, icon: <Hash size={15} /> }] : []),
  ];

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    if (id === "contact") {
      openContact();
      return;
    }
    scrollToTarget(id);
  };

  return (
    <footer
      className="relative flex flex-col justify-end overflow-visible pt-28 sm:pt-36 pb-12 text-blue-ink"
      style={{
        background: "var(--footer)",
      }}
    >
      {/* =========================================================================
          TOP ORGANIC OCEAN WAVE CURVES
          Exact matching swooping valleys and sharp wave crests transitioning smoothly
          from the pure white (#ffffff) page canvas above into the pastel sky footer.
          ========================================================================= */}
      <div
        className="absolute -top-px left-0 right-0 w-full overflow-hidden pointer-events-none leading-none z-10 h-16 sm:h-24 md:h-32 lg:h-36"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          {/* Subtle translucent back wave layer for atmospheric ocean wave depth */}
          <path
            d="M0,0 L1440,0 L1440,140
               C1380,142 1330,148 1270,140
               C1240,136 1220,110 1205,110
               C1175,110 1120,195 1060,195
               C1005,195 960,145 910,145
               C875,145 835,175 770,175
               C720,175 680,135 610,110
               C570,95 540,110 490,110
               C415,110 330,35 240,30
               C160,25 80,60 0,50
               Z"
            fill="var(--paper)"
            fillOpacity="0.4"
          />

          {/* Primary crisp white top edge creating the exact organic wave crests */}
          <path
            d="M0,0 L1440,0 L1440,159
               C1385,159 1325,162 1270,152
               C1235,145 1220,136 1215,136
               C1210,136 1198,146 1180,165
               C1140,205 1095,220 1060,220
               C1030,220 990,198 955,180
               C935,170 915,166 890,172
               C845,182 805,191 768,191
               C745,191 710,190 660,165
               C615,142 585,121 570,121
               C555,121 535,128 505,130
               C480,132 440,128 380,108
               C320,85 275,52 250,52
               C235,52 215,58 180,68
               C140,78 70,82 0,75
               Z"
            fill="var(--paper)"
          />
        </svg>
      </div>

      {/* =========================================================================
          BOTTOM FLOATING CLOUD PUFF ACCENTS (Z-0)
          Soft decorative secondary cloud puffs safely clipped within their own layer.
          ========================================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        {/* Bottom-Right Cloud Puff Accent */}
        <div
          className="absolute -bottom-8 -right-8 pointer-events-none w-72 sm:w-96 md:w-[480px] h-48 sm:h-64 opacity-70 filter drop-shadow-[0_15px_30px_rgba(56,189,248,0.3)]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 500 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M100,280 C44.8,280 0,235.2 0,180 C0,132.5 33.1,92.8 77.8,82.4 C92.7,35.1 136.8,0 189.5,0 C234.3,0 272.5,25.2 291.5,62.2 C303.7,56.8 317.3,53.8 331.6,53.8 C382.4,53.8 424,93.6 426.2,143.7 C440.6,151.7 450,167.2 450,185 C450,211.5 429.5,233.1 403.4,234.8 C398.8,260.6 376.3,280 349.5,280 Z"
              fill="var(--wave)"
            />
          </svg>
        </div>

        {/* Bottom-Left Complementary Cloud Puff Accent */}
        <div
          className="absolute -bottom-10 -left-12 pointer-events-none w-64 sm:w-80 md:w-[380px] h-40 sm:h-56 opacity-50 filter drop-shadow-[0_12px_28px_rgba(56,189,248,0.22)]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 450 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M60,240 C26.9,240 0,213.1 0,180 C0,152.1 19.1,128.7 45.4,121.8 C54.3,80.7 90.7,50 134,50 C143.4,50 152.4,51.5 160.8,54.4 C175.7,21.7 209.1,0 248,0 C295.5,0 335.2,32.8 346,76.9 C355.6,73.7 365.8,72 376.5,72 C417.1,72 450,104.9 450,145.5 C450,154.5 448.4,163.1 445.4,171.1 C454.4,179.3 460,191 460,204 C460,223.9 443.9,240 424,240 Z"
              fill="var(--wave)"
            />
          </svg>
        </div>
      </div>

      {/* =========================================================================
          MAIN CONTENT AREA (Z-20)
          Centered container housing all brand elements, astronaut card, links, 3D model, and notes.
          ========================================================================= */}
      <div className="max-w-6xl mx-auto px-6 relative z-20 w-full overflow-visible">
        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14 overflow-visible">
          {/* Brand & Social Card */}
          <div className="col-span-2 md:col-span-1 overflow-visible">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 128 128"
                  className="w-7 h-7 drop-shadow-[0_1px_3px_rgba(15,23,42,0.12)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="12"
                    y="34"
                    width="104"
                    height="60"
                    rx="30"
                    ry="30"
                    stroke="currentColor"
                    strokeWidth="11"
                    fill="none"
                  />
                  <circle cx="46" cy="64" r="13" fill="currentColor" />
                  <circle cx="82" cy="64" r="13" fill="currentColor" />
                </svg>
              </div>
              <span className="font-bold text-lg text-blue-ink tracking-tight whitespace-nowrap">
                {personal.name}
              </span>
            </div>
            <p className="text-blue-copy text-sm leading-relaxed mb-6 font-normal">
              Agentic systems.
              <br />
              Reliable AI.
            </p>

            <AstronautSocialCard />

          </div>

          {/* Right 3 columns: Links at top + Interactive 3D Littlest Tokyo below on the right side */}
          <div className="col-span-2 md:col-span-3 flex flex-col justify-between overflow-visible">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="text-xs font-semibold text-blue-accent uppercase tracking-wider mb-4">
                    {category}
                  </h4>
                  <ul className="space-y-2.5">
                    {links.map((link) => (
                      <li key={link.label}>
                        {"external" in link && link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-copy text-sm hover:text-blue-accent transition-colors flex items-center gap-1 group font-medium"
                          >
                            {link.label}
                            <ArrowUpRight
                              size={12}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-accent"
                            />
                          </a>
                        ) : (
                          <a
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollTo(link.href);
                            }}
                            className="text-blue-copy text-sm hover:text-blue-accent transition-colors block text-left font-medium"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Interactive 3D Littlest Tokyo Diorama (Right Side below links) */}
            <div className="mt-6 md:mt-2 flex justify-center md:justify-end">
              <LittlestTokyoModel className="w-full max-w-[340px] h-[240px] sm:h-[260px]" />
            </div>
          </div>
        </div>

        <nav aria-label="Social profiles" className="mb-8 flex flex-wrap justify-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-ink/15 bg-paper/70 px-4 py-2.5 text-sm font-medium text-blue-ink transition hover:-translate-y-0.5 hover:border-[#0284c7]/40 hover:bg-paper"
            >
              {link.icon}
              {link.label}
              <ArrowUpRight size={12} className="text-blue-accent" />
            </a>
          ))}
        </nav>

        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <VisitPreferences />
          <Link href="/studio" prefetch={false} className="text-sm font-medium hover:underline">Owner studio</Link>
        </div>

        {/* Divider with subtle cyan border */}
        <div className="border-t border-[rgba(56,189,248,0.25)] py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-muted text-xs font-normal">
            Crafted with curiosity. Engineered with intelligence🤍
          </p>
          <p className="text-blue-muted text-xs font-normal">
            Code » Learn » Innovate » Repeat © 2026
          </p>
        </div>

        {/* Giant name watermark */}
        <div className="overflow-hidden -mx-6 mt-4 pointer-events-none select-none">
          <motion.div
            initial={{ y: 80 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-center font-black"
            style={{
              fontSize: "clamp(80px, 18vw, 220px)",
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              color: "rgba(3, 105, 161, 0.08)",
              userSelect: "none",
              paddingBottom: "0",
            }}
          >
            S U J A L
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
