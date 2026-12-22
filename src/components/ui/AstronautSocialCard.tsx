"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP, gsap, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { GithubIcon, LinkedinIcon } from "@/components/ui/GithubIcon";
import { Hash, Mail } from "lucide-react";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { openContact } from "@/lib/contact-modal";
import "./astronaut-card.css";

export default function AstronautSocialCard({ className = "" }: { className?: string }) {
  const { personal, media } = usePortfolioContent();
  const containerRef = useRef<HTMLDivElement>(null);
  const babyTravelRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (isReducedMotion() || !babyTravelRef.current || !containerRef.current) return;

    // Vector calculation from footer dock up to Contact anchor
    const getDelta = () => {
      const anchor = document.getElementById("contact-astronaut-anchor");
      const berth = containerRef.current;
      if (!anchor || !berth) return { deltaX: -180, deltaY: -700 };

      const anchorRect = anchor.getBoundingClientRect();
      const berthRect = berth.getBoundingClientRect();

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollX = window.scrollX || window.pageXOffset || 0;

      const anchorCenterX = anchorRect.left + scrollX + anchorRect.width / 2;
      const anchorCenterY = anchorRect.top + scrollY + anchorRect.height / 2;

      // Resting center of baby image within the berth (top 0 to 190px, horizontally centered)
      const babyRestingCenterX = berthRect.left + scrollX + berthRect.width / 2;
      const babyRestingCenterY = berthRect.top + scrollY + 95;

      return {
        deltaX: anchorCenterX - babyRestingCenterX,
        deltaY: anchorCenterY - babyRestingCenterY,
      };
    };

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Starts in the far top-left CORNER parallel to 'Get in Touch',
    // glides straight down the left corner gutter clear of the parchment, then docks into footer card
    mm.add("(min-width: 768px)", () => {
      const anchor = document.getElementById("contact-astronaut-anchor");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: anchor || "#contact",
          start: "top 15%",
          endTrigger: containerRef.current,
          end: "bottom 95%",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        babyTravelRef.current,
        {
          x: () => getDelta().deltaX,
          y: () => getDelta().deltaY,
          rotate: -6,
          scale: 1,
          immediateRender: true,
        },
        {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          ease: "power1.inOut",
        }
      );
    });

    // Mobile: Responsive flight path from corner
    mm.add("(max-width: 767px)", () => {
      const anchor = document.getElementById("contact-astronaut-anchor");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: anchor || "#contact",
          start: "top 15%",
          endTrigger: containerRef.current,
          end: "bottom 95%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        babyTravelRef.current,
        {
          x: () => getDelta().deltaX,
          y: () => getDelta().deltaY,
          rotate: -6,
          scale: 0.9,
          immediateRender: true,
        },
        {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          ease: "power1.inOut",
        }
      );
    });

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => clearTimeout(timer);
  });

  return (
    <div ref={containerRef} className={`astronaut-card ${className}`}>
      {/* Outer wrapper: travels from 'Ready to build' into footer dock on scroll */}
      <div
        ref={babyTravelRef}
        className="relative w-full flex justify-center z-50 cursor-pointer pointer-events-auto"
        style={{ willChange: "transform" }}
      >
        {/* Inner element: keeps ambient continuous floating bob/tilt animation */}
        <Image
          className="image"
          alt=""
          aria-hidden="true"
          src={media.mascotImage}
          width={160}
          height={190}
          style={{ width: "auto", height: "auto" }}
          unoptimized
        />
      </div>

      <div className="heading">Connect With Me</div>
      <div className="icons">
        <button type="button" className="email-link" onClick={openContact} title="Open the contact form" aria-label="Open the contact form">
          <Mail size={18} />
        </button>
        {personal.github && (
          <a className="github-link" href={personal.github} target="_blank" rel="noopener noreferrer" title="GitHub">
            <GithubIcon size={18} />
          </a>
        )}
        {personal.linkedin && (
          <a className="linkedin-link" href={personal.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
        )}
        {personal.hashnode && (
          <a className="hashnode-link" href={personal.hashnode} target="_blank" rel="noopener noreferrer" title="Hashnode">
            <Hash size={18} />
          </a>
        )}
      </div>
    </div>
  );
}
