"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import "./preloader.css";

/**
 * =========================================================================
 * ARCHITECTURAL BRUSHED TITANIUM "ASR" PRELOADER
 * CNC-machined brushed titanium surface, faint AI/ML & systems syntax backdrop,
 * engraved monogram with specular sheen sweep, and 3-layer viscous liquid curtain exit.
 * =========================================================================
 */

const ATMOSPHERIC_DUST = [
  { cx: 118, cy: 185, r: 1.4, o: 0.45 },
  { cx: 162, cy: 205, r: 1.0, o: 0.35 },
  { cx: 198, cy: 170, r: 1.6, o: 0.5 },
  { cx: 235, cy: 215, r: 0.9, o: 0.3 },
  { cx: 274, cy: 175, r: 1.5, o: 0.45 },
  { cx: 312, cy: 202, r: 1.1, o: 0.35 },
  { cx: 348, cy: 182, r: 1.4, o: 0.4 },
  { cx: 376, cy: 200, r: 1.0, o: 0.3 },
  { cx: 142, cy: 155, r: 1.1, o: 0.35 },
  { cx: 295, cy: 158, r: 1.2, o: 0.4 },
] as const;

interface CodeToken {
  text: string;
  tone?: "dim" | "hi";
}

interface CodeFragment {
  position: { top?: string; bottom?: string; left?: string; right?: string };
  opacity: number;
  lines: readonly (readonly CodeToken[])[];
}

const CODE_FRAGMENTS: readonly CodeFragment[] = [
  {
    position: { top: "11%", left: "7%" },
    opacity: 0.065,
    lines: [
      [{ text: "// 0x00A4F8 :: tensor_graph_init", tone: "dim" }],
      [
        { text: "const weights = " },
        { text: "Float32Array", tone: "hi" },
        { text: ".from(latentSpace);" },
      ],
      [
        { text: "assert(tensor.shape === " },
        { text: "[1, 4096, 128]", tone: "hi" },
        { text: ");" },
      ],
    ],
  },
  {
    position: { top: "13%", right: "8%" },
    opacity: 0.06,
    lines: [
      [{ text: "# cuda_kernel_dispatch :: fp16", tone: "dim" }],
      [
        { text: "@triton.jit def " },
        { text: "flash_attn_fwd", tone: "hi" },
        { text: "(Q, K, V, stride_qm):" },
      ],
      [
        { text: "    pid = tl.program_id(axis=" },
        { text: "0", tone: "hi" },
        { text: ")" },
      ],
    ],
  },
  {
    position: { top: "38%", left: "5%" },
    opacity: 0.05,
    lines: [
      [
        { text: "struct " },
        { text: "NeuralPipeline", tone: "hi" },
        { text: " {" },
      ],
      [{ text: "  precision: " }, { text: "FP16_MIXED", tone: "hi" }, { text: "," }],
      [{ text: "  kv_cache_mb: " }, { text: "2048", tone: "hi" }, { text: "," }],
      [{ text: "};" }],
    ],
  },
  {
    position: { top: "41%", right: "6%" },
    opacity: 0.05,
    lines: [
      [{ text: "vec3 normal = normalize(v_tangent * brushedGrain);" }],
      [
        { text: "float spec = pow(max(dot(N, H), " },
        { text: "0.0", tone: "hi" },
        { text: "), " },
        { text: "64.0", tone: "hi" },
        { text: ");" },
      ],
      [{ text: "gl_FragColor = vec4(titaniumAlbedo * spec, 1.0);" }],
    ],
  },
  {
    position: { bottom: "15%", left: "8%" },
    opacity: 0.06,
    lines: [
      [
        { text: "[SYS::BOOT]", tone: "dim" },
        { text: " mounting inference_engine_v4..." },
      ],
      [
        { text: "await runtime." },
        { text: "synchronize", tone: "hi" },
        { text: "({ stream: 0x01 });" },
      ],
    ],
  },
  {
    position: { bottom: "14%", right: "7%" },
    opacity: 0.065,
    lines: [
      [
        { text: "0x7FFE89A0: " },
        { text: "MOV", tone: "hi" },
        { text: " RAX, [RDI + 0x18]" },
      ],
      [
        { text: "0x7FFE89A4: " },
        { text: "VFMADD231PS", tone: "hi" },
        { text: " ZMM0, ZMM1, ZMM2" },
      ],
      [{ text: "// latency: 0.42ms | throughput: 98.4%", tone: "dim" }],
    ],
  },
];

const FULL_NAME_CHARS = "SUJAL SRIVASTAVA".split("");
const FULL_CURTAIN_PATH = "M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z";

export default function Preloader({ children }: { children: React.ReactNode }) {
  const [isRemoved, setIsRemoved] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const studioBeamRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const pathTopRef = useRef<SVGPathElement>(null);
  const pathMidRef = useRef<SVGPathElement>(null);
  const pathMainRef = useRef<SVGPathElement>(null);

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const delayedExitRef = useRef<gsap.core.Tween | null>(null);
  const isExitingRef = useRef(false);

  const triggerExitCurtain = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    delayedExitRef.current?.kill();
    delayedExitRef.current = null;
    masterTlRef.current?.pause();

    const waveTop = { y: 100, curve: 0 };
    const waveMid = { y: 100, curve: 0 };
    const waveMain = { y: 100, curve: 0 };

    const updatePaths = () => {
      pathTopRef.current?.setAttribute(
        "d",
        `M 0 0 L 100 0 L 100 ${waveTop.y} Q 50 ${waveTop.y + waveTop.curve} 0 ${waveTop.y} Z`
      );
      pathMidRef.current?.setAttribute(
        "d",
        `M 0 0 L 100 0 L 100 ${waveMid.y} Q 50 ${waveMid.y + waveMid.curve} 0 ${waveMid.y} Z`
      );
      pathMainRef.current?.setAttribute(
        "d",
        `M 0 0 L 100 0 L 100 ${waveMain.y} Q 50 ${waveMain.y + waveMain.curve} 0 ${waveMain.y} Z`
      );
    };

    const container = containerRef.current;
    const tl = gsap.timeline({
      onUpdate: updatePaths,
      onComplete: () => {
        document.body.style.overflow = "";
        setIsRemoved(true);
      },
    });
    exitTlRef.current = tl;

    // 1. Subtle mechanical settle & upward optical fade
    if (contentRef.current) {
      tl.to(contentRef.current, {
        scale: 0.965,
        duration: 0.16,
        ease: "power2.out",
      }).to(
        contentRef.current,
        {
          y: -60,
          scale: 1.02,
          opacity: 0,
          filter: "blur(6px)",
          duration: 0.42,
          ease: "power3.in",
        },
        0.12
      );
    }

    if (studioBeamRef.current) {
      tl.to(
        studioBeamRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        },
        0.1
      );
    }

    if (container) {
      const fadeTargets = container.querySelectorAll(
        ".pl-code-snippet, .pl-brushed-metal, .pl-footer-bar"
      );
      tl.to(
        fadeTargets,
        {
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
        },
        0.08
      );
    }

    // 2. Layer 1: Brushed Titanium Edge (Leads the pull)
    tl.to(waveTop, { y: 0, duration: 0.85, ease: "expo.inOut" }, 0.14)
      .to(waveTop, { curve: 42, duration: 0.4, ease: "power2.out" }, 0.14)
      .to(waveTop, { curve: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" }, 0.54);

    // 3. Layer 2: Machined Gunmetal Mid-Layer
    tl.to(waveMid, { y: 0, duration: 0.85, ease: "expo.inOut" }, 0.19)
      .to(waveMid, { curve: 38, duration: 0.4, ease: "power2.out" }, 0.19)
      .to(waveMid, { curve: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" }, 0.59);

    // 4. Layer 3: Deep Carbon Obsidian Main Curtain
    tl.to(waveMain, { y: 0, duration: 0.85, ease: "expo.inOut" }, 0.24)
      .to(waveMain, { curve: 34, duration: 0.4, ease: "power2.out" }, 0.24)
      .to(waveMain, { curve: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" }, 0.64);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const skip = requestAnimationFrame(() => setIsRemoved(true));
      return () => cancelAnimationFrame(skip);
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let isMounted = true;
    let ctx: gsap.Context | null = null;

    const startPreloader = () => {
      if (!isMounted || !containerRef.current) return;

      ctx = gsap.context(() => {
        if (contentRef.current) {
          gsap.set(contentRef.current, {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
          });
        }
        if (studioBeamRef.current) {
          gsap.set(studioBeamRef.current, { opacity: 0 });
        }
        if (progressLineRef.current) {
          gsap.set(progressLineRef.current, { scaleX: 0 });
        }

        gsap.set(".pl-brushed-metal", { opacity: 0.48 });
        gsap.set(".pl-code-snippet", { opacity: 0, y: 8 });
        gsap.set(".asr-ink", {
          strokeDashoffset: 2200,
          fillOpacity: 0,
          strokeWidth: 1.7,
        });
        gsap.set(".asr-swoosh", { strokeDashoffset: 1 });
        gsap.set(".asr-dust", { opacity: 0, y: 14 });
        gsap.set(".asr-name-char", { opacity: 0, y: 14, filter: "blur(6px)" });
        gsap.set(".asr-subtitle", { opacity: 0, letterSpacing: "0.55em" });

        const tl = gsap.timeline({
          onComplete: () => {
            delayedExitRef.current = gsap.delayedCall(0.45, triggerExitCurtain);
          },
        });
        masterTlRef.current = tl;

        if (studioBeamRef.current) {
          tl.to(studioBeamRef.current, { opacity: 1, duration: 1.25, ease: "power2.out" }, 0);
        }
        if (progressLineRef.current) {
          tl.to(progressLineRef.current, { scaleX: 1, duration: 3.3, ease: "power1.inOut" }, 0);
        }

        tl.to(
          ".pl-code-snippet",
          {
            opacity: (_: number, el: HTMLElement) =>
              parseFloat(el.dataset.targetOpacity || "0.055"),
            y: 0,
            duration: 1.35,
            stagger: 0.09,
            ease: "power2.out",
          },
          0.12
        )
          .to(
            ".asr-ink",
            {
              strokeDashoffset: 0,
              duration: 1.35,
              stagger: 0.32,
              ease: "power3.inOut",
            },
            0.25
          )
          .to(
            ".asr-ink",
            {
              fillOpacity: 1,
              strokeWidth: 0.65,
              duration: 0.75,
              stagger: 0.32,
              ease: "power2.out",
            },
            0.95
          )
          .to(
            ".asr-swoosh",
            {
              strokeDashoffset: 0,
              duration: 0.85,
              ease: "expo.out",
            },
            1.75
          )
          .to(
            ".asr-dust",
            {
              opacity: (i: number) => ATMOSPHERIC_DUST[i]?.o ?? 0.35,
              y: -28,
              duration: 1.25,
              stagger: { amount: 0.45, from: "random" },
              ease: "power1.out",
            },
            2.0
          )
          .to(
            ".asr-dust",
            {
              opacity: 0,
              duration: 0.45,
              stagger: { amount: 0.3, from: "random" },
            },
            2.8
          )
          .to(
            ".asr-name-char",
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.65,
              stagger: 0.024,
              ease: "power3.out",
            },
            2.15
          )
          .to(
            ".asr-subtitle",
            {
              opacity: 0.65,
              letterSpacing: "0.38em",
              duration: 0.8,
              ease: "power3.out",
            },
            2.45
          );
      }, containerRef);
    };

    if (typeof document !== "undefined" && document.fonts?.load) {
      Promise.race([
        document.fonts.load('700 146px "Cinzel Decorative"', "ASR"),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]).then(startPreloader, startPreloader);
    } else {
      startPreloader();
    }

    return () => {
      isMounted = false;
      delayedExitRef.current?.kill();
      masterTlRef.current?.kill();
      exitTlRef.current?.kill();
      ctx?.revert();
      document.body.style.overflow = originalOverflow;
    };
  }, [triggerExitCurtain]);

  if (isRemoved) return children;

  return (
    <div
      id="preloader-container"
      ref={containerRef}
      aria-label="Loading Portfolio"
      title="Click anywhere to enter"
      onClick={triggerExitCurtain}
    >
      {/* 3-Layer Elastic Viscous Curtain */}
      <svg className="liquid-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          {/* Layer 1: Bright Brushed Titanium Leading Edge */}
          <linearGradient id="titaniumTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          {/* Layer 2: Machined Gunmetal Mid-Layer */}
          <linearGradient id="gunmetalMidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <path ref={pathTopRef} d={FULL_CURTAIN_PATH} fill="url(#titaniumTopGrad)" />
        <path ref={pathMidRef} d={FULL_CURTAIN_PATH} fill="url(#gunmetalMidGrad)" />
        <path ref={pathMainRef} d={FULL_CURTAIN_PATH} fill="#0a0c10" />
      </svg>

      {/* CNC Brushed Metal Texture, Directional Beam & Film Grain */}
      <div className="pl-brushed-metal" />
      <div ref={studioBeamRef} className="pl-studio-beam" />
      <div className="pl-grain" />

      {/* Ultra-Subtle AI/ML & Systems Coding Syntax Layer */}
      <div className="pl-code-backdrop" aria-hidden="true">
        {CODE_FRAGMENTS.map((frag, fragIdx) => (
          <div
            key={fragIdx}
            className="pl-code-snippet"
            style={frag.position}
            data-target-opacity={frag.opacity}
          >
            {frag.lines.map((line, lineIdx) => (
              <div key={lineIdx}>
                {line.map((token, tokIdx) => (
                  <span
                    key={tokIdx}
                    className={
                      token.tone === "dim"
                        ? "pl-code-token-dim"
                        : token.tone === "hi"
                          ? "pl-code-token-hi"
                          : undefined
                    }
                  >
                    {token.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Centerpiece Monogram Stage */}
      <div ref={contentRef} className="preloader-content">
        <svg className="asr-logo" viewBox="0 0 480 280" aria-hidden="true">
          <defs>
            {/* Anisotropic Metallic Titanium Specular Sweep */}
            <linearGradient
              id="titaniumSheenGrad"
              gradientUnits="userSpaceOnUse"
              x1="40"
              y1="0"
              x2="340"
              y2="0"
              spreadMethod="reflect"
            >
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="30%" stopColor="#cbd5e1" />
              <stop offset="65%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#e2e8f0" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-150 0;280 0;-150 0"
                dur="3.8s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          {/* Calligraphic Engraved Monogram S S */}
          <text x="240" y="186" textAnchor="middle">
            <tspan className="asr-ink">S</tspan>
            <tspan className="asr-ink" dx="10">
              S
            </tspan>
          </text>

          {/* Signature Calligraphic Underline Swoosh */}
          <path
            className="asr-swoosh"
            pathLength={1}
            d="M 88 222 C 175 250 315 200 394 228"
          />

          {/* Subtle Atmospheric Micro-Dust Particles */}
          <g>
            {ATMOSPHERIC_DUST.map((dust, idx) => (
              <circle
                key={idx}
                cx={dust.cx}
                cy={dust.cy}
                r={dust.r}
                fill="#cbd5e1"
                className="asr-dust"
              />
            ))}
          </g>
        </svg>

        {/* Per-Character Kinetic Name & Tagline */}
        <div className="asr-name-wrapper">
          <div className="asr-name" aria-label="SUJAL SRIVASTAVA">
            {FULL_NAME_CHARS.map((char, idx) => (
              <span key={idx} className="asr-name-char">
                {char === " " ? "\u00A0\u00A0" : char}
              </span>
            ))}
          </div>
          <div className="asr-subtitle">Portfolio &bull; 2026</div>
        </div>
      </div>

      {/* Minimalist Hairline Progress Gauge */}
      <div className="pl-footer-bar">
        <div className="pl-track">
          <div ref={progressLineRef} className="pl-fill" />
        </div>
        <span className="pl-skip-hint">Click anywhere to enter</span>
      </div>
    </div>
  );
}
