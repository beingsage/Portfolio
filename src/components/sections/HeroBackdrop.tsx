"use client";

import { useEffect, useRef } from "react";

export default function HeroBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void video.play().catch((error: unknown) => {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Unable to play the hero background video.", error);
      }
    });
    return () => video.pause();
  }, []);

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="metadata"
        poster="/media/hero-building-karma-poster.jpg"
        className="hero-background-video"
        tabIndex={-1}
      >
        <source src="/media/karma-system-keynote.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
