"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

export default function HeroMediaSlideshow() {
  const { media } = usePortfolioContent();
  const photos = media.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [photos.length]);

  const activePhoto = photos.length ? photos[activeIndex % photos.length] : null;
  return (
    <div className="absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {activePhoto && <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activePhoto}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 hero-image-mask"
          style={{ willChange: "clip-path" }}
        >
          <Image
            src={activePhoto}
            alt=""
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>}
      <div className="absolute inset-0 hero-overlay" />
    </div>
  );
}
