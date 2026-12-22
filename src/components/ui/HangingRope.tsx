"use client";

import React from "react";

interface HangingRopeProps {
  className?: string;
}

export default function HangingRope({ className = "" }: HangingRopeProps) {
  return (
    <div className="w-full bg-gradient-to-b from-[#ebeff5] via-[#ebeff5]/60 to-[#F5F5F0] overflow-visible">
      <div
        className={`relative z-30 w-full max-w-5xl mx-auto px-4 sm:px-6 h-[280px] sm:h-[350px] md:h-[400px] lg:h-[440px] select-none pointer-events-none overflow-visible ${className}`}
        aria-hidden="true"
      >
      <svg
        viewBox="0 0 1000 380"
        className="w-full h-full overflow-visible pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Blueprint Dot Matrix Pattern */}
          <pattern
            id="hangingRopeDotPattern"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="12" cy="12" r="1.3" fill="#87977A" opacity="0.32" />
          </pattern>

          {/* Fade Mask for Dot Pattern spanning across both ropes */}
          <linearGradient id="dotsFadeMask" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="6%" stopColor="white" stopOpacity="0.85" />
            <stop offset="94%" stopColor="white" stopOpacity="0.85" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="hangingRopeDotsMask">
            <rect width="1000" height="380" fill="url(#dotsFadeMask)" />
          </mask>

          {/* Deep Ambient Drop Shadow for True Physical Presence */}
          <filter
            id="realRopeShadow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feDropShadow
              dx="3"
              dy="10"
              stdDeviation="7"
              floodColor="rgba(38, 53, 42, 0.24)"
            />
            <feDropShadow
              dx="1"
              dy="2"
              stdDeviation="2"
              floodColor="rgba(35, 22, 10, 0.35)"
            />
          </filter>

          {/* Micro-crevice strand shadow for helical definition */}
          <filter id="hempCrevice" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0.5"
              dy="1.2"
              stdDeviation="0.8"
              floodColor="rgba(42, 27, 12, 0.45)"
            />
          </filter>

          {/* Natural Twisted Manila / Hemp Fiber Gradients */}
          <linearGradient id="hempFiberGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4E3C6" />
            <stop offset="28%" stopColor="#DFC090" />
            <stop offset="68%" stopColor="#B28C57" />
            <stop offset="100%" stopColor="#604422" />
          </linearGradient>

          <linearGradient id="hempFiberGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EED5B0" />
            <stop offset="30%" stopColor="#D2AF7B" />
            <stop offset="70%" stopColor="#A57F4B" />
            <stop offset="100%" stopColor="#553A1B" />
          </linearGradient>

          <linearGradient id="hempFiberGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7E6CA" />
            <stop offset="25%" stopColor="#E1C392" />
            <stop offset="65%" stopColor="#BA955E" />
            <stop offset="100%" stopColor="#6C4D28" />
          </linearGradient>

          {/* Marine Steel Hardware Gradient */}
          <linearGradient id="steelRiggingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="35%" stopColor="#334155" />
            <stop offset="70%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Heavy Solid Brass Crimp Ferrule */}
          <linearGradient id="brassCrimpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="40%" stopColor="#CA8A04" />
            <stop offset="85%" stopColor="#854D0E" />
            <stop offset="100%" stopColor="#422006" />
          </linearGradient>

          {/* Crimson Anchor Bracket for About Section */}
          <linearGradient id="crimsonAnchorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A81D22" />
            <stop offset="50%" stopColor="#730E12" />
            <stop offset="100%" stopColor="#420608" />
          </linearGradient>
        </defs>

        {/* Blueprint Dot Grid Background */}
        <rect
          width="1000"
          height="380"
          fill="url(#hangingRopeDotPattern)"
          mask="url(#hangingRopeDotsMask)"
        />

        {/* ===================== LEFT ROPE (Natural Twisted Hemp) ===================== */}
        <g filter="url(#realRopeShadow)">
          {/* Underlying Fiber Core to Prevent Light Bleed */}
          <path
            d="M 160 20 L 160 40 C 160 160, 290 140, 280 230 C 270 310, 320 300, 320 360"
            fill="none"
            stroke="#52391C"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Overlapping Helical Twisted Strands */}
            <g transform="translate(160.00, 26.00) rotate(122.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(160.00, 34.20) rotate(122.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(160.04, 43.56) rotate(120.74)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(160.42, 51.54) rotate(117.69)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(161.20, 59.10) rotate(114.47)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(162.55, 67.23) rotate(110.63)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(164.36, 74.85) rotate(106.64)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(166.90, 82.85) rotate(102.05)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(169.94, 90.29) rotate(97.43)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(173.85, 97.94) rotate(92.40)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(178.27, 104.99) rotate(87.58)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(183.12, 111.50) rotate(83.11)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(188.35, 117.53) rotate(79.07)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(194.47, 123.67) rotate(75.20)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(200.31, 128.87) rotate(72.25)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(206.95, 134.23) rotate(69.65)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(213.13, 138.84) rotate(67.89)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(220.00, 143.68) rotate(66.61)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(226.87, 148.36) rotate(66.05)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(233.67, 152.96) rotate(66.21)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(240.31, 157.54) rotate(67.14)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(246.71, 162.19) rotate(68.89)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(253.33, 167.41) rotate(71.81)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(259.48, 172.88) rotate(75.85)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(265.04, 178.71) rotate(81.08)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(270.28, 185.54) rotate(88.06)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(274.29, 192.41) rotate(95.52)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(277.40, 199.93) rotate(103.59)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(279.49, 208.19) rotate(111.79)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(280.40, 215.71) rotate(118.35)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(280.47, 223.88) rotate(124.43)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(279.72, 232.37) rotate(128.43)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(278.98, 240.63) rotate(125.69)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(278.68, 248.88) rotate(122.37)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(278.90, 256.99) rotate(118.39)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(279.71, 264.86) rotate(113.69)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(281.28, 272.86) rotate(107.95)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(283.76, 280.80) rotate(101.35)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(287.02, 288.15) rotate(94.83)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(291.21, 295.35) rotate(89.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(295.80, 301.90) rotate(85.35)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(300.78, 308.41) rotate(84.33)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(305.91, 315.25) rotate(86.53)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(310.26, 321.89) rotate(91.27)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(314.08, 329.23) rotate(98.06)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(316.87, 336.76) rotate(105.23)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(318.78, 344.90) rotate(112.17)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(319.77, 353.13) rotate(118.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
        </g>

        {/* LEFT TOP INDUSTRIAL TERMINAL CLAMP */}
        <g transform="translate(160, 0)" filter="url(#realRopeShadow)">
          <rect x="-20" y="-4" width="40" height="13" rx="3" fill="url(#steelRiggingGrad)" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="-12" cy="2.5" r="2" fill="#94A3B8" />
          <circle cx="12" cy="2.5" r="2" fill="#94A3B8" />
          <path d="M -11 9 C -11 1, 11 1, 11 9 L 11 15 C 11 21, -11 21, -11 15 Z" fill="none" stroke="url(#steelRiggingGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="-15" y="7.5" width="30" height="4" rx="1.5" fill="#475569" stroke="#94A3B8" strokeWidth="0.8" />
          <rect x="-9" y="15" width="18" height="11" rx="2.5" fill="url(#brassCrimpGrad)" stroke="#422006" strokeWidth="1" />
          <line x1="-9" y1="20.5" x2="9" y2="20.5" stroke="#422006" strokeWidth="1.2" />
        </g>

        {/* LEFT BOTTOM INDUSTRIAL TERMINAL CLAMP */}
        <g transform="translate(320, 380)" filter="url(#realRopeShadow)">
          <rect x="-9" y="-26" width="18" height="11" rx="2.5" fill="url(#brassCrimpGrad)" stroke="#422006" strokeWidth="1" />
          <line x1="-9" y1="-20.5" x2="9" y2="-20.5" stroke="#422006" strokeWidth="1.2" />
          <path d="M -11 -15 C -11 -21, 11 -21, 11 -15 L 11 -9 C 11 -3, -11 -3, -11 -9 Z" fill="none" stroke="url(#steelRiggingGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="-15" y="-11.5" width="30" height="4" rx="1.5" fill="#475569" stroke="#94A3B8" strokeWidth="0.8" />
          <rect x="-22" y="-9" width="44" height="16" rx="4" fill="url(#crimsonAnchorGrad)" stroke="#8A171C" strokeWidth="1.6" />
          <circle cx="-13" cy="-1" r="2.2" fill="#E2E8F0" />
          <circle cx="13" cy="-1" r="2.2" fill="#E2E8F0" />
        </g>

        {/* ===================== RIGHT ROPE (Natural Twisted Hemp) ===================== */}
        <g filter="url(#realRopeShadow)">
          {/* Underlying Fiber Core to Prevent Light Bleed */}
          <path
            d="M 840 20 L 840 40 C 840 160, 710 140, 720 230 C 730 310, 680 300, 680 360"
            fill="none"
            stroke="#52391C"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Overlapping Helical Twisted Strands */}
            <g transform="translate(840.00, 26.00) rotate(58.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(840.00, 34.20) rotate(58.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(839.96, 43.56) rotate(59.26)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(839.58, 51.54) rotate(62.31)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(838.80, 59.10) rotate(65.53)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(837.45, 67.23) rotate(69.37)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(835.64, 74.85) rotate(73.36)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(833.10, 82.85) rotate(77.95)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(830.06, 90.29) rotate(82.57)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(826.15, 97.94) rotate(87.60)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(821.73, 104.99) rotate(92.42)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(816.88, 111.50) rotate(96.89)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(811.65, 117.53) rotate(100.93)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(805.53, 123.67) rotate(104.80)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(799.69, 128.87) rotate(107.75)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(793.05, 134.23) rotate(110.35)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(786.87, 138.84) rotate(112.11)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(780.00, 143.68) rotate(113.39)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(773.13, 148.36) rotate(113.95)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(766.33, 152.96) rotate(113.79)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(759.69, 157.54) rotate(112.86)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(753.29, 162.19) rotate(111.11)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(746.67, 167.41) rotate(108.19)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(740.52, 172.88) rotate(104.15)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(734.96, 178.71) rotate(98.92)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(729.72, 185.54) rotate(91.94)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(725.71, 192.41) rotate(84.48)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(722.60, 199.93) rotate(76.41)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(720.51, 208.19) rotate(68.21)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(719.60, 215.71) rotate(61.65)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(719.53, 223.88) rotate(55.57)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(720.28, 232.37) rotate(51.57)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(721.02, 240.63) rotate(54.31)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(721.32, 248.88) rotate(57.63)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(721.10, 256.99) rotate(61.61)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(720.29, 264.86) rotate(66.31)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(718.72, 272.86) rotate(72.05)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(716.24, 280.80) rotate(78.65)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(712.98, 288.15) rotate(85.17)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(708.79, 295.35) rotate(91.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(704.20, 301.90) rotate(94.65)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(699.22, 308.41) rotate(95.67)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(694.09, 315.25) rotate(93.47)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(689.74, 321.89) rotate(88.73)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(685.92, 329.23) rotate(81.94)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(683.13, 336.76) rotate(74.77)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad1)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(681.22, 344.90) rotate(67.83)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad2)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
            <g transform="translate(680.23, 353.13) rotate(62.00)" filter="url(#hempCrevice)">
              <ellipse cx="0" cy="0" rx="12" ry="5.8" fill="url(#hempFiberGrad3)" stroke="#543A1B" strokeWidth="0.75" />
              <path d="M -8 -1.2 Q 0 -0.4 8 1.4" stroke="rgba(65, 40, 15, 0.45)" strokeWidth="0.7" fill="none" />
              <path d="M -7 1.4 Q 0 2.2 7 3.2" stroke="rgba(60, 36, 12, 0.35)" strokeWidth="0.6" fill="none" />
              <path d="M -9 -2.8 Q 0 -2.1 7.5 -1.0" stroke="rgba(255, 245, 220, 0.55)" strokeWidth="0.7" fill="none" />
            </g>
        </g>

        {/* RIGHT TOP INDUSTRIAL TERMINAL CLAMP */}
        <g transform="translate(840, 0)" filter="url(#realRopeShadow)">
          <rect x="-20" y="-4" width="40" height="13" rx="3" fill="url(#steelRiggingGrad)" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="-12" cy="2.5" r="2" fill="#94A3B8" />
          <circle cx="12" cy="2.5" r="2" fill="#94A3B8" />
          <path d="M -11 9 C -11 1, 11 1, 11 9 L 11 15 C 11 21, -11 21, -11 15 Z" fill="none" stroke="url(#steelRiggingGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="-15" y="7.5" width="30" height="4" rx="1.5" fill="#475569" stroke="#94A3B8" strokeWidth="0.8" />
          <rect x="-9" y="15" width="18" height="11" rx="2.5" fill="url(#brassCrimpGrad)" stroke="#422006" strokeWidth="1" />
          <line x1="-9" y1="20.5" x2="9" y2="20.5" stroke="#422006" strokeWidth="1.2" />
        </g>

        {/* RIGHT BOTTOM INDUSTRIAL TERMINAL CLAMP */}
        <g transform="translate(680, 380)" filter="url(#realRopeShadow)">
          <rect x="-9" y="-26" width="18" height="11" rx="2.5" fill="url(#brassCrimpGrad)" stroke="#422006" strokeWidth="1" />
          <line x1="-9" y1="-20.5" x2="9" y2="-20.5" stroke="#422006" strokeWidth="1.2" />
          <path d="M -11 -15 C -11 -21, 11 -21, 11 -15 L 11 -9 C 11 -3, -11 -3, -11 -9 Z" fill="none" stroke="url(#steelRiggingGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="-15" y="-11.5" width="30" height="4" rx="1.5" fill="#475569" stroke="#94A3B8" strokeWidth="0.8" />
          <rect x="-22" y="-9" width="44" height="16" rx="4" fill="url(#crimsonAnchorGrad)" stroke="#8A171C" strokeWidth="1.6" />
          <circle cx="-13" cy="-1" r="2.2" fill="#E2E8F0" />
          <circle cx="13" cy="-1" r="2.2" fill="#E2E8F0" />
        </g>
      </svg>
    </div>
    </div>
  );
}
