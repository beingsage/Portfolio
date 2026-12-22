"use client";

import React from "react";

interface BotanicalLeafAccentProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  size?: number;
  opacity?: number;
}

/**
 * BotanicalLeafAccent
 * Soft, elegant watercolor-style botanical leaf branches inspired by the Sage Green reference art.
 * Crafted with pure layered SVG vector paths, soft gradients, and delicate vein details.
 */
export default function BotanicalLeafAccent({
  position = "top-left",
  className = "",
  size = 280,
  opacity = 0.85,
}: BotanicalLeafAccentProps) {
  const getTransform = () => {
    switch (position) {
      case "top-right":
        return "scale(-1, 1)";
      case "bottom-left":
        return "scale(1, -1)";
      case "bottom-right":
        return "scale(-1, -1)";
      case "top-left":
      default:
        return "none";
    }
  };

  const getPositionClass = () => {
    switch (position) {
      case "top-right":
        return "top-0 right-0";
      case "bottom-left":
        return "bottom-0 left-0";
      case "bottom-right":
        return "bottom-0 right-0";
      case "top-left":
      default:
        return "top-0 left-0";
    }
  };

  return (
    <div
      className={`absolute ${getPositionClass()} pointer-events-none select-none z-0 overflow-hidden ${className}`}
      style={{
        width: size,
        height: size,
        opacity,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ transform: getTransform(), transformOrigin: "center center" }}
      >
        <defs>
          {/* Soft Watercolor Sage Wash */}
          <radialGradient id="sageAura" cx="20%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#87977A" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#DCE8D3" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F5F5F0" stopOpacity="0" />
          </radialGradient>

          {/* Leaf Gradients */}
          <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9AA88E" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#87977A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5E7052" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="leafGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B4C4AA" stopOpacity="0.75" />
            <stop offset="70%" stopColor="#87977A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#6E8062" stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id="leafGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DCE8D3" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#A3B497" stopOpacity="0.65" />
          </linearGradient>

          {/* Soft Stem Gradient */}
          <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5C43" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6D8163" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Ambient Watercolor Aura Background */}
        <circle cx="40" cy="40" r="140" fill="url(#sageAura)" />

        {/* Soft Background Ghost Leaves */}
        <path
          d="M 12 18 C 35 15, 65 32, 75 58 C 85 84, 55 95, 38 88 C 22 80, 8 48, 12 18 Z"
          fill="url(#leafGradLight)"
        />
        <path
          d="M 45 8 C 72 12, 105 38, 110 70 C 114 98, 92 112, 72 105 C 50 96, 38 62, 45 8 Z"
          fill="url(#leafGradLight)"
        />

        {/* Primary Graceful Branch / Stem */}
        <path
          d="M 0 0 C 35 25, 75 60, 118 115 C 152 158, 185 215, 235 270"
          stroke="url(#stemGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Secondary Sub-branch 1 */}
        <path
          d="M 72 58 C 98 62, 135 72, 160 88"
          stroke="url(#stemGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Secondary Sub-branch 2 */}
        <path
          d="M 120 118 C 150 128, 192 142, 222 170"
          stroke="url(#stemGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* --- FOREGROUND SAGE LEAVES --- */}
        {/* Leaf 1 (Top Stem Origin) */}
        <path
          d="M 28 22 C 48 8, 76 16, 88 38 C 98 58, 82 78, 62 74 C 42 68, 24 45, 28 22 Z"
          fill="url(#leafGrad1)"
        />
        <path
          d="M 32 25 Q 58 45 78 52"
          stroke="#3D4E37"
          strokeWidth="1.2"
          strokeOpacity="0.5"
          fill="none"
        />

        {/* Leaf 2 (Upper Branch Right) */}
        <path
          d="M 72 58 C 95 42, 128 46, 142 68 C 152 88, 136 108, 114 102 C 92 95, 70 78, 72 58 Z"
          fill="url(#leafGrad2)"
        />
        <path
          d="M 75 62 Q 108 80 132 84"
          stroke="#3D4E37"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Leaf 3 (Opposing Upper Left) */}
        <path
          d="M 58 48 C 45 68, 38 98, 52 118 C 65 132, 85 125, 92 108 C 98 88, 88 62, 58 48 Z"
          fill="url(#leafGrad1)"
        />
        <path
          d="M 60 52 Q 72 90 78 112"
          stroke="#3D4E37"
          strokeWidth="1"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Leaf 4 (Mid Branch Center) */}
        <path
          d="M 118 115 C 145 98, 178 105, 194 128 C 205 148, 190 168, 168 162 C 145 155, 122 135, 118 115 Z"
          fill="url(#leafGrad1)"
        />
        <path
          d="M 122 118 Q 155 138 182 142"
          stroke="#3D4E37"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Leaf 5 (Mid Branch Lower Left) */}
        <path
          d="M 105 105 C 92 128, 88 158, 105 178 C 120 192, 140 185, 146 168 C 152 148, 138 122, 105 105 Z"
          fill="url(#leafGrad2)"
        />
        <path
          d="M 108 108 Q 125 148 132 170"
          stroke="#3D4E37"
          strokeWidth="1.1"
          strokeOpacity="0.4"
          fill="none"
        />

        {/* Leaf 6 (Lower Branch Far Right) */}
        <path
          d="M 160 162 C 190 148, 225 155, 238 178 C 248 198, 232 218, 210 212 C 188 205, 165 185, 160 162 Z"
          fill="url(#leafGrad1)"
        />
        <path
          d="M 164 165 Q 198 185 225 190"
          stroke="#3D4E37"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Leaf 7 (Terminal Tip Leaves) */}
        <path
          d="M 215 240 C 235 230, 260 238, 268 255 C 274 268, 262 280, 248 276 C 232 272, 218 258, 215 240 Z"
          fill="url(#leafGrad2)"
        />
        <path
          d="M 218 242 Q 242 256 258 260"
          stroke="#3D4E37"
          strokeWidth="1"
          strokeOpacity="0.4"
          fill="none"
        />
      </svg>
    </div>
  );
}
