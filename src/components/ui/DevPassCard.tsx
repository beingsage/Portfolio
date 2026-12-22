"use client";

import React, { forwardRef, useState } from "react";
import Image from "next/image";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import "./devpass.css";

interface DevPassCardProps {
  className?: string;
  style?: React.CSSProperties;
}

export const DevPassCard = forwardRef<HTMLDivElement, DevPassCardProps>(
  ({ className = "", style }, ref) => {
    const { personal, media } = usePortfolioContent();
    const [isFlipped, setIsFlipped] = useState(false);

    const toggleFlip = (e: React.MouseEvent) => {
      // Allow clicking links without flipping
      if ((e.target as HTMLElement).closest("a")) return;
      setIsFlipped((prev) => !prev);
    };

    return (
      <div
        ref={ref}
        style={style}
        className={`devpass-wrapper ${className}`}
        onClick={toggleFlip}
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? "Flip to pass front" : "Flip to developer credentials back"}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
      >
        <div className={`ticket-flipper ${isFlipped ? "is-flipped" : ""}`}>
          
          {/* Flip Hint Pill */}
          <div className="t-flip-hint">
            <span>{isFlipped ? "VIEW FRONT" : "CLICK TO FLIP"}</span>
            <span>↺</span>
          </div>

          {/* ========================================================
              FACE 1: FRONT VIP CONFERENCE PASS
              ======================================================== */}
          <div className="ticket-face ticket-front">
            <div className="ticket">
              {/* Top Main Section */}
              <div className="t-main">
                <div className="t-content">
                  <div className="t-header">
                    <div className="t-logo">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      S U J A L
                    </div>
                    <div className="t-type">Dev Pass</div>
                  </div>

                  <div className="t-title">
                      Applied<br />AI Engineer
                  </div>
                  <div className="t-subtitle">Agentic Systems · AI Memory</div>

                  <div className="t-details">
                    <div className="t-detail-item">
                      <span className="t-label">Name</span>
                      <span className="t-value">{personal.name}</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">Location</span>
                      <span className="t-value">{personal.location}</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">Education</span>
                      <span className="t-value">Amity University, Delhi</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">Focus</span>
                      <span className="t-value">Agent memory</span>
                    </div>
                  </div>
                </div>

                {/* Perforation Cut / Notch */}
                <div
                  className="t-perforation"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    transform: "translateY(50%)",
                  }}
                >
                  <div className="t-perf-line" />
                </div>
              </div>

              {/* Bottom Stub / Barcode Section */}
              <div className="t-stub">
                <div className="t-barcode-container">
                  <div className="t-barcode" />
                  <div className="t-barcode-id">SS-APPLIED-AI</div>
                </div>
                <div className="t-admit">
                  <div className="t-admit-text">Seat</div>
                  <div className="t-admit-num">AI</div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              FACE 2: BACK DEVELOPER CREDENTIALS & NFC HUD
              ======================================================== */}
          <div className="ticket-face ticket-back">
            <div className="ticket h-full">
              <div className="t-back-main">
                <div className="t-content">
                  
                  {/* Security Clearance Header */}
                  <div className="t-back-header">
                    <div className="t-back-badge">
                      <span className="t-back-led" />
                      <span>PROFILE // APPLIED AI</span>
                    </div>
                    <span className="font-mono text-[9px] text-white/50 tracking-wider">
                      SUJAL // NOIDA
                    </span>
                  </div>

                  {/* Simulated Contactless NFC Chip */}
                  <div className="t-nfc-chip">
                    <div className="t-chip-graphic">
                      <div className="t-chip-line h" />
                      <div className="t-chip-line v1" />
                      <div className="t-chip-line v2" />
                    </div>
                    <div className="t-nfc-info">
                      <span className="t-nfc-title">SMARTPASS NFC // 13.56 MHz</span>
                      <span className="t-nfc-sub">ISO/IEC 14443-A ENCRYPTED</span>
                    </div>
                  </div>

                  {/* Developer System Specs */}
                  <div className="t-back-specs">
                    <div className="t-spec-row">
                      <span className="t-spec-key">PRIMARY ROLE</span>
                      <span className="t-spec-val text-[#d9ff5c]">{personal.role}</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">CODENAME</span>
                      <span className="t-spec-val">{personal.name}</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">CORE TOOLCHAIN</span>
                      <span className="t-spec-val">LangGraph · FastAPI · MCP</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">DOMAIN</span>
                      <span className="t-spec-val">Agent memory · cloud reliability</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">STATUS</span>
                      <span className="t-spec-val text-[#40c463]">● ONEAI IN PROGRESS</span>
                    </div>
                  </div>

                  {/* Companion Mascot Cyber Avatar */}
                  <div className="t-mascot-container mt-3 flex items-center justify-center">
                    <div className="relative group/cat flex items-center justify-center">
                      {/* Ambient Cyber Aura Glow */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed]/25 via-[#ff70a6]/25 to-[#d9ff5c]/20 blur-md pointer-events-none scale-90 group-hover/cat:scale-115 transition-transform duration-300" />
                      
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                        <Image
                          src={media.devPassImage}
                          alt="DevPass Companion Mascot"
                          width={120}
                          height={120}
                          className="object-contain w-full h-full drop-shadow-[0_0_8px_rgba(255,255,255,0.45)] drop-shadow-[0_4px_16px_rgba(124,58,237,0.35)] transition-transform duration-300 group-hover/cat:scale-105"
                          priority
                        />
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }
);

DevPassCard.displayName = "DevPassCard";

export default DevPassCard;
