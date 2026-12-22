"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { ExperienceItem } from "@/types/portfolio";
import { Briefcase, Trophy, GraduationCap } from "lucide-react";
import PokeballLoader from "@/components/ui/PokeballLoader";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";

/**
 * =========================================================================
 * PEACH BLOSSOM PASTEL DESIGN SYSTEM (Experience & Timeline Edition)
 * Inspired by warm peach blossom tones, blush pink light, soft cream & Scandinavian minimalism.
 *
 * Color System:
 * - Main Background:      #FFF8F4 (Warm Soft Peach-Cream)
 * - Secondary Background: #FFF0E9 (Soft Blush / Warm Apricot)
 * - Card Background:      #FFFFFF / rgba(255,255,255,0.92) Frosted Glass
 * - Primary Accent:       #E9B6A5 (Warm Peach Blossom Accent)
 * - Secondary Accent:     #F6DDD2 (Soft Peach Veil)
 * - Soft Coral:           #D99580 (Warm Coral Rose Highlights)
 * - Primary Text:         #493B38 (Deep Espresso Charcoal / Warm Plum)
 * - Secondary Text:       #88756F (Soft Warm Mocha Slate)
 * - Border:               #F0DDD5 (Delicate Warm Peach Border)
 * =========================================================================
 */

const typeIcon = {
  work: <Briefcase size={15} />,
  achievement: <Trophy size={15} />,
  education: <GraduationCap size={15} />,
};

// 28 radiating sunburst iris rays (precomputed with 2-decimal precision to avoid SSR float hydration discrepancies)
const EYE_RAYS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i * 360) / 28;
  const rad = (angle * Math.PI) / 180;
  return {
    key: i,
    x1: Number((Math.cos(rad) * 20).toFixed(2)),
    y1: Number((Math.sin(rad) * 20).toFixed(2)),
    x2: Number((Math.cos(rad) * 44).toFixed(2)),
    y2: Number((Math.sin(rad) * 44).toFixed(2)),
  };
});

// Woodcut eyelash ticks along upper eyelid
const EYELASH_TICKS = [-44, -28, -12, 0, 12, 28, 44].map((deg, i) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    key: i,
    x1: Number((140 + Math.cos(rad) * 62).toFixed(2)),
    y1: Number((75 + Math.sin(rad) * 46).toFixed(2)),
    x2: Number((140 + Math.cos(rad) * 78).toFixed(2)),
    y2: Number((75 + Math.sin(rad) * 58).toFixed(2)),
  };
});

/**
 * PeachBlossomSurrealEye
 * Hypnotic surrealist eye artwork re-themed in Peach Blossom Pastel & Coral palette.
 * Features an organic pupil that gazes toward cursor coordinates with ambient breathing.
 */
function PeachBlossomSurrealEye() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    let animFrame: number | null = null;
    let isIdle = true;
    let isVisible = false;
    let t = 0;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const updateTransform = () => {
      if (pupilRef.current) {
        pupilRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
    };

    const scheduleFrame = () => {
      if (isVisible && !motionPreference.matches && animFrame === null) {
        animFrame = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      animFrame = null;
      if (!isVisible) return;

      if (isIdle) {
        t += 0.035;
        targetX = Math.sin(t) * 7;
        targetY = Math.cos(t * 0.75) * 3.5;
      }

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      updateTransform();

      scheduleFrame();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const maxTrackRadius = 14;
      const angle = Math.atan2(dy, dx);
      const intensity = Math.min(dist / 320, 1);
      const trackDist = intensity * maxTrackRadius;

      targetX = Math.cos(angle) * trackDist;
      targetY = Math.sin(angle) * trackDist;
      isIdle = false;

      scheduleFrame();
    };

    const onMouseLeave = () => {
      isIdle = true;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          window.addEventListener("mousemove", onMouseMove, { passive: true });
          window.addEventListener("mouseleave", onMouseLeave);
          scheduleFrame();
        } else {
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseleave", onMouseLeave);
          isIdle = true;
          if (animFrame !== null) {
            cancelAnimationFrame(animFrame);
            animFrame = null;
          }
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      if (animFrame !== null) cancelAnimationFrame(animFrame);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-[240px] sm:w-[280px] h-[140px] sm:h-[170px] select-none pointer-events-none drop-shadow-[0_8px_30px_rgba(217,149,128,0.18)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 170"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="peachAlmondClip">
            <path d="M 25 85 Q 140 12 255 85 Q 140 158 25 85 Z" />
          </clipPath>

          <radialGradient id="peachIrisGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0E9" />
            <stop offset="45%" stopColor="#E9B6A5" />
            <stop offset="85%" stopColor="#D99580" />
            <stop offset="100%" stopColor="#493B38" />
          </radialGradient>
        </defs>

        {/* Ambient Echo Aura Rings (Concentric Pulsing Eyelid Ripples) */}
        <path
          d="M 15 85 Q 140 -2 265 85 Q 140 172 15 85 Z"
          fill="none"
          stroke="#E9B6A5"
          strokeWidth="1.2"
          strokeOpacity="0.4"
          strokeDasharray="4 4"
        />
        <path
          d="M 5 85 Q 140 178 275 85"
          fill="none"
          stroke="#F6DDD2"
          strokeWidth="1.2"
          strokeOpacity="0.5"
          strokeDasharray="4 4"
        />

        {/* Eyelid base contour (Deep Espresso with Soft Coral edge) */}
        <path
          d="M 25 85 Q 140 12 255 85 Q 140 158 25 85 Z"
          fill="#FFF8F4"
          stroke="#493B38"
          strokeWidth="2.5"
          strokeOpacity="0.9"
        />

        {/* Sclera & Iris inside almond clip */}
        <g clipPath="url(#peachAlmondClip)">
          {/* Warm Peach Sclera */}
          <rect x="0" y="0" width="280" height="170" fill="#FFF8F4" />

          {/* Sclera Soft Coral Shading */}
          <path
            d="M 25 85 Q 85 45 105 85 Q 85 125 25 85 Z"
            fill="#E9B6A5"
            opacity="0.25"
          />
          <path
            d="M 255 85 Q 195 45 175 85 Q 195 125 255 85 Z"
            fill="#E9B6A5"
            opacity="0.25"
          />

          {/* Tracking Iris & Pupil Group */}
          <g ref={pupilRef} className="will-change-transform">
            {/* Iris Outer Border */}
            <circle cx="140" cy="85" r="48" fill="#493B38" />

            {/* Iris Body in Peach Blossom Gradient */}
            <circle cx="140" cy="85" r="45" fill="url(#peachIrisGlow)" />

            {/* Concentric rings in iris */}
            <circle
              cx="140"
              cy="85"
              r="38"
              fill="none"
              stroke="#FFF8F4"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <circle
              cx="140"
              cy="85"
              r="30"
              fill="none"
              stroke="#FFF8F4"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />

            {/* Radiating Iris Rays */}
            <g transform="translate(140, 85)">
              {EYE_RAYS.map((r) => (
                <line
                  key={r.key}
                  x1={r.x1}
                  y1={r.y1}
                  x2={r.x2}
                  y2={r.y2}
                  stroke="#FFF8F4"
                  strokeWidth={r.key % 2 === 0 ? "1.2" : "0.75"}
                  strokeOpacity={r.key % 2 === 0 ? "0.9" : "0.6"}
                />
              ))}
            </g>

            {/* Pupil (Deep Espresso Charcoal) */}
            <circle cx="140" cy="85" r="19" fill="#493B38" />

            {/* Catchlight / Reflection */}
            <circle cx="132" cy="77" r="6.8" fill="#FFFFFF" />
            <circle cx="149" cy="92" r="2.8" fill="#FFFFFF" opacity="0.9" />
          </g>

          {/* Upper eyelid interior shadow */}
          <path
            d="M 25 85 Q 140 12 255 85"
            fill="none"
            stroke="#493B38"
            strokeWidth="5"
            opacity="0.25"
          />
        </g>

        {/* Woodcut Eyelash ticks along upper eyelid */}
        {EYELASH_TICKS.map((t) => (
          <line
            key={t.key}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="#D99580"
            strokeWidth="1.6"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * TitaniumMilestoneCard
 * Architectural Brushed Titanium & Carbon Obsidian milestone plate matching the Preloader material system.
 * Features CNC diagonal brushed metal grain, directional overhead beam, chamfered specular rim,
 * corner machined rivets, and zero-rerender cursor-tracking metallic sheen.
 */
function TitaniumMilestoneCard({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (!card || !spot) return;
    const rect = card.getBoundingClientRect();
    spot.style.opacity = "1";
    spot.style.background = `radial-gradient(360px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(248, 250, 252, 0.14), rgba(148, 163, 184, 0.05) 38%, transparent 72%)`;
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  const statusTags: Record<string, string> = {
    work: index === 0 ? "SOFTWARE ENGINEERING" : "FRONTEND ENGINEERING",
    achievement: "PODIUM FINISH",
    education: "CORE SPECIALIZATION",
  };

  const indexStr = `0${index + 1}`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl p-6 sm:p-7 border border-[#334155]/90 hover:border-[#94a3b8]/70 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.48),inset_0_1px_0_rgba(248,250,252,0.2)] hover:shadow-[0_24px_56px_-12px_rgba(10,12,16,0.65),inset_0_1px_0_rgba(248,250,252,0.34)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #131a24 0%, #0a0c10 54%, #0f172a 100%)",
      }}
    >
      {/* Top Machined Chamfer Specular Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px opacity-80 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            "linear-gradient(90deg, transparent 4%, rgba(248,250,252,0.55) 28%, rgba(203,213,225,0.9) 50%, rgba(148,163,184,0.4) 74%, transparent 96%)",
        }}
      />

      {/* CNC-Machined Diagonal Brushed Titanium Micro-Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-38deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(-38deg, rgba(148,163,184,0.02) 0px, rgba(148,163,184,0.02) 2px, transparent 2px, transparent 9px)",
        }}
      />

      {/* Directional Overhead Studio Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(132deg, rgba(248,250,252,0.09) 0%, rgba(203,213,225,0.04) 28%, rgba(15,23,42,0.01) 58%, rgba(5,7,11,0.5) 100%)",
        }}
      />

      {/* Anisotropic Specular Sweep on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent group-hover:translate-x-[340%] transition-transform duration-1000 ease-out"
      />

      {/* Interactive Cursor-Tracking Brushed Titanium Glint */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
      />

      {/* Large Engraved Brushed Titanium Index */}
      <span
        aria-hidden="true"
        className="font-dm-serif text-6xl sm:text-7xl font-normal select-none pointer-events-none absolute right-5 top-2.5 leading-none bg-gradient-to-b from-[#f8fafc]/22 via-[#94a3b8]/10 to-transparent bg-clip-text text-transparent group-hover:from-[#f8fafc]/35 transition-all"
      >
        {indexStr}
      </span>

      {/* Precision Machined Corner Titanium Rivets */}
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-2.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#f8fafc] via-[#94a3b8] to-[#1e293b] opacity-55 shadow-[0_0_4px_rgba(248,250,252,0.3)] pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#f8fafc] via-[#94a3b8] to-[#1e293b] opacity-55 shadow-[0_0_4px_rgba(248,250,252,0.3)] pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#f8fafc] via-[#94a3b8] to-[#1e293b] opacity-55 shadow-[0_0_4px_rgba(248,250,252,0.3)] pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#f8fafc] via-[#94a3b8] to-[#1e293b] opacity-55 shadow-[0_0_4px_rgba(248,250,252,0.3)] pointer-events-none"
      />

      {/* Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 relative z-10">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold text-[#e2e8f0] bg-[#1e293b]/85 border border-[#475569]/60 shadow-[inset_0_1px_0_rgba(248,250,252,0.12)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f8fafc] shadow-[0_0_6px_rgba(248,250,252,0.8)] animate-pulse" />
          {statusTags[item.type] || "ARCHIVE"}
        </span>

        <span className="text-xs font-mono text-[#cbd5e1] font-medium bg-[#0f172a]/90 border border-[#334155] px-3 py-1 rounded-full whitespace-nowrap shadow-[inset_0_1px_0_rgba(248,250,252,0.08)]">
          {item.period}
        </span>
      </div>

      {/* Title & Organization */}
      <div className="mb-3 relative z-10">
        <h3 className="font-dm-serif text-2xl sm:text-[27px] font-normal text-[#f8fafc] group-hover:text-white transition-colors tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm font-mono text-[#cbd5e1]/85 tracking-wider uppercase font-semibold mt-1">
          {item.company}
        </p>
      </div>

      {/* Description */}
      <p className="text-[#94a3b8] text-sm sm:text-[14.5px] leading-relaxed mb-5 relative z-10 font-normal">
        {item.description}
      </p>

      {/* Machined Gunmetal Tech Chips */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {item.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-md text-xs font-mono border border-[#334155] bg-[#0f172a]/90 text-[#cbd5e1] font-medium hover:border-[#cbd5e1]/60 hover:text-[#f8fafc] hover:bg-[#1e293b] shadow-[inset_0_1px_0_rgba(248,250,252,0.06)] transition-colors"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * BotanicalVineSpine
 * Self-measuring 1:1 pixel SVG botanical ink vine (zero distortion) with
 * smooth S-curve stem, companion tendril, stitched sketch guide, and
 * attached peach blossoms & sage leaves that sprout directly from the stem.
 */
const VINE_CYCLES = 5;
const VINE_CENTER_X = 70;
const VINE_AMPLITUDE = 20;

function sampleVineX(ratio: number, amplitude = VINE_AMPLITUDE): number {
  return VINE_CENTER_X + Math.sin(ratio * Math.PI * VINE_CYCLES) * amplitude;
}

function buildSinePath(height: number, amplitude: number): string {
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const r = i / steps;
    const x = sampleVineX(r, amplitude).toFixed(1);
    const y = (r * height).toFixed(1);
    pts.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  return pts.join(" ");
}

const VINE_BLOOM_RATIOS = [
  { ratio: 0.11, variant: "blossom" as const },
  { ratio: 0.23, variant: "leaf" as const },
  { ratio: 0.36, variant: "blossom" as const },
  { ratio: 0.49, variant: "leaf" as const },
  { ratio: 0.62, variant: "blossom" as const },
  { ratio: 0.75, variant: "leaf" as const },
  { ratio: 0.88, variant: "blossom" as const },
];

function BotanicalVineSpine() {
  const spineRef = useRef<HTMLDivElement>(null);
  const primaryPathRef = useRef<SVGPathElement>(null);
  const tendrilPathRef = useRef<SVGPathElement>(null);
  const [height, setHeight] = useState(1200);

  useEffect(() => {
    const el = spineRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver((entries) => {
      const h = Math.round(entries[0]?.contentRect.height || 0);
      if (h > 100) {
        setHeight((prev) => (Math.abs(prev - h) > 4 ? h : prev));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { primaryD, tendrilD, accents } = useMemo(() => {
    const primary = buildSinePath(height, VINE_AMPLITUDE);
    const tendril = buildSinePath(height, -VINE_AMPLITUDE * 0.68);
    const nodes = VINE_BLOOM_RATIOS.map((item) => {
      const py = item.ratio * height;
      const px = sampleVineX(item.ratio, VINE_AMPLITUDE);
      // Sprout outward toward the outer side of the local wave crest
      const dir = px >= VINE_CENTER_X ? 1 : -1;
      const tipX = px + dir * 24;
      const tipY = py - 10;
      const ctrlX = px + dir * 12;
      const ctrlY = py - 12;
      return {
        ...item,
        px,
        py,
        dir,
        tipX,
        tipY,
        petioleD: `M ${px.toFixed(1)} ${py.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
      };
    });
    return { primaryD: primary, tendrilD: tendril, accents: nodes };
  }, [height]);

  useGSAP(
    () => {
      const spineEl = spineRef.current;
      const primaryEl = primaryPathRef.current;
      const tendrilEl = tendrilPathRef.current;
      if (!spineEl || !primaryEl || !tendrilEl) return;

      const primaryLen = primaryEl.getTotalLength();
      const tendrilLen = tendrilEl.getTotalLength();

      if (isReducedMotion()) {
        primaryEl.style.strokeDasharray = "none";
        primaryEl.style.strokeDashoffset = "0";
        tendrilEl.style.strokeDasharray = "none";
        tendrilEl.style.strokeDashoffset = "0";
        return;
      }

      primaryEl.style.strokeDasharray = `${primaryLen}`;
      tendrilEl.style.strokeDasharray = `${tendrilLen}`;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: spineEl,
          start: "top 75%",
          end: "bottom 82%",
          scrub: 0.6,
        },
      });

      tl.fromTo(
        primaryEl,
        { strokeDashoffset: primaryLen },
        { strokeDashoffset: 0, ease: "none" },
        0
      ).fromTo(
        tendrilEl,
        { strokeDashoffset: tendrilLen },
        { strokeDashoffset: 0, ease: "none" },
        0.03
      );

      gsap.utils.toArray<SVGGElement>(".vine-bloom-node").forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0.25, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: node,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: spineRef, dependencies: [height] }
  );

  return (
    <div
      ref={spineRef}
      className="absolute left-6 md:left-1/2 top-4 bottom-7 w-[140px] -translate-x-1/2 pointer-events-none z-0 overflow-visible"
      aria-hidden="true"
    >
      <svg
        width="140"
        height={height}
        viewBox={`0 0 140 ${height}`}
        className="w-[140px] h-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="botanicalVineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D99580" />
            <stop offset="32%" stopColor="#493B38" />
            <stop offset="68%" stopColor="#D99580" />
            <stop offset="100%" stopColor="#5A6E52" />
          </linearGradient>
        </defs>

        {/* Faint under-trace so the S-curve silhouette is always delicately visible */}
        <path
          d={primaryD}
          stroke="#F0DDD5"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Hand-sketched dashed botanical craft guide */}
        <path
          d={tendrilD}
          stroke="#E9B6A5"
          strokeWidth="1.25"
          strokeOpacity="0.6"
          strokeDasharray="4 7"
          strokeLinecap="round"
        />

        {/* Scroll-drawn fine curling companion tendril */}
        <path
          ref={tendrilPathRef}
          d={tendrilD}
          stroke="#D99580"
          strokeWidth="1.4"
          strokeOpacity="0.75"
          strokeLinecap="round"
        />

        {/* Scroll-drawn primary calligraphic ink vine */}
        <path
          ref={primaryPathRef}
          d={primaryD}
          stroke="url(#botanicalVineGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Attached Peach Blossoms & Sage Leaves sprouting directly from the vine stem */}
        {accents.map((acc, idx) => (
          <g
            key={idx}
            className="vine-bloom-node"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            {/* Petiole stem connecting blossom/leaf directly to main vine */}
            <path
              d={acc.petioleD}
              stroke="#493B38"
              strokeWidth="1.35"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />
            <circle cx={acc.px} cy={acc.py} r="2.2" fill="#D99580" />

            {acc.variant === "blossom" ? (
              <g transform={`translate(${acc.tipX}, ${acc.tipY})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <path
                    key={deg}
                    d="M 0 -1.8 C -3.8 -6.8, -4.2 -12.5, 0 -13.5 C 4.2 -12.5, 3.8 -6.8, 0 -1.8 Z"
                    transform={`rotate(${deg})`}
                    fill="#FFF0E9"
                    stroke="#D99580"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                ))}
                <circle cx="0" cy="0" r="3.2" fill="#D99580" stroke="#493B38" strokeWidth="0.9" />
                <circle cx="-0.8" cy="-0.8" r="0.9" fill="#FFF8F4" />
              </g>
            ) : (
              <g
                transform={`translate(${acc.tipX}, ${acc.tipY}) scale(${acc.dir}, 1)`}
              >
                {/* Crafted sage leaf */}
                <path
                  d="M 0 0 C 3 -9, 13 -11, 18 -9 C 16 -2, 10 6, 0 0 Z"
                  fill="#DCE8D3"
                  stroke="#493B38"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 1 -0.5 C 6 -4, 11 -6.5, 16 -8.2"
                  stroke="#5A6E52"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Companion coral bud */}
                <circle
                  cx="-2"
                  cy="5"
                  r="2.4"
                  fill="#E9B6A5"
                  stroke="#493B38"
                  strokeWidth="0.95"
                />
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Experience() {
  const { experience, copy } = usePortfolioContent();
  const sectionRef = useRef<HTMLDivElement>(null);
  usePauseOffscreenAnimation(sectionRef);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const mm = gsap.matchMedia();

      const animateExpHeading = (tl: gsap.core.Timeline) => {
        tl.fromTo(
          ".exp-heading-word",
          { y: 34, rotate: 4, opacity: 0 },
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "all",
          },
          "-=0.2"
        ).fromTo(
          ".exp-heading-accent",
          { clipPath: "inset(0 100% 0 0)", scale: 0.96, opacity: 0 },
          {
            clipPath: "inset(0 0% 0 0)",
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "expo.out",
            clearProps: "all",
          },
          "-=0.32"
        );
      };

      // Desktop & Tablet entrance timeline
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });

        tl.fromTo(
          cardRef.current,
          { y: 20, scale: 0.99, opacity: 0.2 },
          { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: "power2.out", clearProps: "all" }
        )
        .fromTo(
          ".exp-loader",
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)", clearProps: "all" },
          "-=0.2"
        );
        animateExpHeading(tl);
      });

      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 98%",
            toggleActions: "play none none none",
          },
        });

        tl.fromTo(
          cardRef.current,
          { y: 15, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", clearProps: "all" }
        )
        .fromTo(
          ".exp-loader",
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.5)", clearProps: "all" },
          "-=0.15"
        );
        animateExpHeading(tl);
      });

      // Staggered reveal for timeline entries alternating from left & right
      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>(".timeline-entry-left").forEach((entry) => {
          gsap.from(entry, {
            scrollTrigger: {
              trigger: entry,
              start: "top 95%",
              once: true,
            },
            x: -30,
            opacity: 0,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "all",
          });
        });

        gsap.utils.toArray<HTMLElement>(".timeline-entry-right").forEach((entry) => {
          gsap.from(entry, {
            scrollTrigger: {
              trigger: entry,
              start: "top 95%",
              once: true,
            },
            x: 30,
            opacity: 0,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "all",
          });
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>(".timeline-entry-left").forEach((entry) => {
          gsap.from(entry, {
            scrollTrigger: {
              trigger: entry,
              start: "top 95%",
              once: true,
            },
            x: -35,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "all",
          });
        });

        gsap.utils.toArray<HTMLElement>(".timeline-entry-right").forEach((entry) => {
          gsap.from(entry, {
            scrollTrigger: {
              trigger: entry,
              start: "top 95%",
              once: true,
            },
            x: 35,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "all",
          });
        });
      });

      gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => {
        gsap.from(dot, {
          scrollTrigger: {
            trigger: dot,
            start: "top 95%",
            once: true,
          },
          scale: 0.3,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(2)",
          clearProps: "all",
        });
      });

      if (sectionRef.current?.querySelector(".pokeball-end")) {
        gsap.from(".pokeball-end", {
          scrollTrigger: {
            trigger: ".pokeball-end",
            start: "top 92%",
            once: true,
          },
          scale: 0.2,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(2)",
          clearProps: "all",
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-ice via-peach via-15% via-blush/75 via-50% to-peach text-umber scroll-mt-24 pt-16 sm:pt-24 pb-28 sm:pb-36"
    >
      {/* ========================================================
          PEACH BLOSSOM AMBIENT LIGHTING & GLOW ORBS
          ======================================================== */}
      <div className="absolute top-10 right-10 w-[520px] h-[520px] bg-[#E9B6A5]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[580px] h-[580px] bg-[#F6DDD2]/35 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#D99580]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Subtle Peach Blossom Halftone Texture with smooth fade-out at bottom */}
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(#E9B6A5_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black_65%,transparent)]" />

      <div ref={cardRef} className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ========================================================
            HEADER: Peach Blossom Meta, Title & Surreal Eye
            ======================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-2xl">


            {/* Title with Luxury Editorial Typography */}
            <h2
              aria-label={`${copy.experienceHeadingStart} ${copy.experienceHeadingAccent}.`}
              className="exp-heading font-dm-serif text-5xl sm:text-7xl md:text-8xl text-umber leading-[0.96] tracking-tight select-none"
            >
              <span className="inline-flex gap-x-4 overflow-hidden">
                {copy.experienceHeadingStart.split(" ").map((word, index) => (
                  <span key={`${word}-${index}`} className="exp-heading-word inline-block">{word}</span>
                ))}
              </span>
              <br />
              <span className="exp-heading-accent inline-block italic font-normal text-[#D99580] drop-shadow-[0_2px_15px_rgba(217,149,128,0.3)]">
                {copy.experienceHeadingAccent}
              </span>
            </h2>

            <p className="mt-4 text-umber-muted text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {copy.experienceDescription}
            </p>
          </div>

          {/* Hypnotic Peach Blossom Surreal Eye */}
          <div className="exp-loader shrink-0 flex items-center justify-center lg:justify-end">
            <PeachBlossomSurrealEye />
          </div>
        </div>

        {/* ========================================================
            TIMELINE CONTAINER (Botanical Art & Craft Vine + Titanium Plates)
            ======================================================== */}
        <div className="timeline-container relative max-w-5xl mx-auto pb-16">
          {/* Self-measuring 1:1 Botanical Ink Vine Spine */}
          <BotanicalVineSpine />

          <div className="space-y-10 md:space-y-14">
            {experience.map((item, i) => {
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={i}
                  className={`timeline-entry ${
                    isLeft ? "timeline-entry-left" : "timeline-entry-right"
                  } relative flex flex-col md:flex-row items-start md:items-center w-full`}
                >
                  {/* Center Node Circle */}
                  <div
                    className="timeline-dot absolute left-6 md:left-1/2 top-6 md:top-[38px] -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center border-2 border-[#D99580] bg-paper z-10 shadow-[0_4px_18px_rgba(217,149,128,0.3)] group/node"
                  >
                    {/* Rotating dashed ring */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#E9B6A5]/70 animate-[spin_12s_linear_infinite]" />
                    <span className="text-[#D99580] group-hover/node:scale-110 transition-transform">
                      {typeIcon[item.type as keyof typeof typeIcon]}
                    </span>
                  </div>

                  {/* Card wrapper */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.5rem)] relative ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    {/* Curved botanical ink stem connector on desktop */}
                    <svg
                      viewBox="0 0 40 20"
                      className={`hidden md:block absolute top-[28px] w-10 h-5 pointer-events-none overflow-visible ${
                        isLeft ? "-right-10" : "-left-10 -scale-x-100"
                      }`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 40 10 C 27 2, 14 17, 0 10"
                        stroke="#D99580"
                        strokeWidth="1.6"
                        strokeDasharray="3 3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 40 10 C 26 14, 13 6, 0 10"
                        stroke="#493B38"
                        strokeWidth="1.35"
                        strokeOpacity="0.65"
                        strokeLinecap="round"
                      />
                      <circle cx="20" cy="10" r="2.2" fill="#FFF0E9" stroke="#D99580" strokeWidth="1" />
                    </svg>

                    {/* Architectural Brushed Titanium Milestone Plate */}
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.25 }}
                    >
                      <TitaniumMilestoneCard item={item} index={i} />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ending Pokéball at the finish of the center line */}
          <div className="pokeball-end absolute left-6 md:left-1/2 bottom-0 -translate-x-1/2 z-20 flex flex-col items-center gap-3 drop-shadow-[0_4px_16px_rgba(217,149,128,0.3)]">
            <div className="relative p-1 rounded-full border border-[#F0DDD5] bg-paper shadow-[0_4px_20px_rgba(217,149,128,0.25)]">
              <PokeballLoader />
            </div>
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#D99580] font-semibold uppercase bg-paper px-3.5 py-1 rounded-full border border-[#F0DDD5] shadow-xs">
              CHRONICLE 2022 — 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
