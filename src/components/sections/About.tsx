"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import "./about-reveal.css";

export default function About() {
  const { personal, media, copy } = usePortfolioContent();
  const pinRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const expertise = copy.aboutExpertise;
  const [firstName, ...surname] = personal.name.trim().split(/\s+/);

  useEffect(() => {
    const pinEl = pinRef.current;
    const maskEl = maskRef.current;
    const sectionEl = sectionRef.current;
    if (!pinEl || !maskEl || !sectionEl) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches) {
      // Accessibility fallback: keep mask fully open for reduced motion
      gsap.set(maskEl, { clipPath: "none", webkitClipPath: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      // Dynamic hypotenuse calculation ensuring the circle covers the viewport on all screen sizes
      const calculateMaxRadius = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        return Math.ceil(Math.hypot(w, h));
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top 78%",
          once: true, // Smooth single-play entrance so content is NEVER trapped with low visibility
        },
      });

      // 1. Iris / Circular mask expansion from 0px to full viewport coverage (entrance)
      tl.fromTo(
        maskEl,
        {
          clipPath: "circle(0px at 50% 50%)",
          webkitClipPath: "circle(0px at 50% 50%)",
        },
        {
          clipPath: () => `circle(${calculateMaxRadius()}px at 50% 50%)`,
          webkitClipPath: () => `circle(${calculateMaxRadius()}px at 50% 50%)`,
          ease: "power3.inOut",
          duration: 0.9,
          clearProps: "all",
          onComplete: () => {
            if (maskEl) {
              maskEl.style.clipPath = "none";
              maskEl.style.removeProperty("-webkit-clip-path");
            }
          },
        }
      );

      // 2. Text & Content Animation — triggers EVERY SINGLE TIME the user scrolls to About!
      const contentTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          toggleActions: "restart none restart none",
        },
      });

      contentTl
        .fromTo(
          ".about-heading-top",
          { y: 42, clipPath: "inset(0 0 100% 0)", opacity: 0 },
          {
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 0.75,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        )
        .fromTo(
          ".about-heading-sub",
          { x: -32, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          ".about-signature",
          { x: -24, rotate: -4, opacity: 0, filter: "blur(6px)" },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power3.out",
            clearProps: "filter",
          },
          "-=0.45"
        )
        .fromTo(
          ".about-surname",
          { letterSpacing: "0.14em", opacity: 0, y: 18 },
          {
            letterSpacing: "-0.02em",
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "expo.out",
            clearProps: "letterSpacing",
          },
          "-=0.5"
        )
        .fromTo(
          ".about-image",
          { y: 70, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          "-=0.55"
        )
        .fromTo(
          ".about-content > *",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".expertise-item",
          { x: 25, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" },
          "-=0.4"
        );
    }, pinRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pinRef} className="about-reveal-wrapper relative w-full pt-0 sm:pt-1 pb-6 sm:pb-10 bg-surface">
      <div className="about-reveal-pin relative w-full flex items-center justify-center overflow-visible">
        {/* Circular Clip-Path Iris Mask */}
        <div ref={maskRef} className="about-circular-mask relative w-full flex items-center justify-center">
          {/* Inner About Section Component (100% Full Opacity & Unchanged) */}
          <section
            ref={sectionRef}
            id="about"
            className="relative z-20 w-[96%] max-w-[1440px] inset-x-0 mx-auto scroll-mt-28 sm:scroll-mt-36 border border-[#a9231e]/35 bg-[#730e12] p-1 sm:p-1.5 md:p-2 rounded-[24px] sm:rounded-[36px] lg:rounded-[44px] overflow-hidden mt-0 mb-4 sm:mb-8 shadow-2xl"
          >
            <div className="relative mx-auto grid w-full grid-cols-1 overflow-hidden rounded-[20px] sm:rounded-[28px] bg-card lg:grid-cols-2">

              {/* Spiderweb Corner Graphic (Cleanly Cropped with Transparent BG) */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-20 pointer-events-none select-none">
                <Image
                  src={media.aboutDecoration}
                  alt="Spiderweb Heart Corner Accent"
                  width={96}
                  height={96}
                  priority
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain select-none pointer-events-none drop-shadow-[0_4px_14px_rgba(43,61,92,0.18)]"
                />
              </div>

              {/* LEFT SIDE - PORTRAIT */}
              <div className="relative flex min-h-[480px] sm:min-h-[540px] lg:min-h-[640px] xl:min-h-[680px] items-end justify-center lg:justify-start lg:pl-4 xl:pl-6 overflow-hidden">
                <h2 className="about-heading pointer-events-none absolute left-[4%] sm:left-[5%] top-[2%] sm:top-[3%] z-0 font-headline text-[clamp(75px,9.5vw,140px)] uppercase leading-[0.95] sm:leading-[0.98] tracking-tight text-rouge">
                  <span className="about-heading-top block">{copy.aboutTitle}</span>
                  <span className="about-heading-sub block">{copy.aboutSubtitle}</span>
                </h2>

                <div className="relative z-10 flex h-full w-full items-center justify-center px-8 pt-24">
                  <div className="about-image relative aspect-[4/5] w-full max-w-[330px] overflow-hidden rounded-[48%_48%_26px_26px] border border-[#a9231e]/20 bg-paper shadow-[0_22px_48px_rgba(45,12,10,0.22)]">
                    <video
                      src={media.aboutPortraitVideo}
                      className="h-full w-full object-cover object-center"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={media.aboutPortrait}
                      aria-label={personal.name}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - CONTENT */}
              <div className="about-content flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-8 lg:py-10 xl:px-12 xl:py-12">
                {/* SECTION NUMBER */}
                <span className="font-headline text-xl sm:text-2xl font-black text-rouge">
                  02
                </span>

                {/* NAME */}
                <div className="mt-4 sm:mt-5">
                  <p className="about-signature font-signature text-4xl sm:text-5xl text-rouge leading-none mb-1">
                    {personal.nickname || firstName}
                  </p>

                  <h2 className="about-surname font-headline text-3xl sm:text-4xl xl:text-5xl uppercase leading-[0.95] tracking-tight text-ink">
                    {surname.join(" ").toUpperCase()}
                  </h2>
                </div>

                {/* DESCRIPTION */}
                <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-[1.75] text-copy">
                  {personal.subtitle} Based in {personal.location}.
                </p>

                {/* EXPERTISE */}
                <div className="mt-6 sm:mt-8">
                  <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-extrabold text-ink">
                    {copy.aboutExpertiseHeading}
                  </h3>

                  <ul className="space-y-3">
                    {expertise.map((item, index) => (
                      <li
                        key={index}
                        className="expertise-item flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-ink"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-[#a9231e]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
