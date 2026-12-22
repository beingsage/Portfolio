"use client";

import { useEffect, useState } from "react";

const TRACKED_SECTION_IDS = [
  "home",
  "beyond-the-code",
  "about",
  "education",
  "skills",
  "projects",
  "gallery",
  "research",
  "credentials",
  "map",
  "github",
  "experience",
  "contact",
] as const;

type Listener = (sectionId: string) => void;

let activeSection = "home";
const listeners = new Set<Listener>();
const visibleRatios = new Map<string, number>();
let cleanupSharedObserver: (() => void) | null = null;

function notify(nextId: string) {
  if (activeSection === nextId) return;
  activeSection = nextId;
  for (const listener of listeners) {
    listener(nextId);
  }
}

function pickActiveFromObserver(): string {
  if (typeof window === "undefined") return "home";

  if (window.scrollY < 120) return "home";

  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 90
  ) {
    return "contact";
  }

  let bestId = activeSection;
  let bestRatio = 0;

  for (const id of TRACKED_SECTION_IDS) {
    const ratio = visibleRatios.get(id) ?? 0;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestId = id;
    }
  }

  return bestRatio > 0 ? bestId : activeSection;
}

function ensureSharedObserver() {
  if (cleanupSharedObserver || typeof window === "undefined") return;

  let frame = 0;
  let observer: IntersectionObserver | null = null;

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!id) continue;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        notify(pickActiveFromObserver());
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    for (const id of TRACKED_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  }

  const onScrollBoundary = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      if (window.scrollY < 120) {
        notify("home");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 90
      ) {
        notify("contact");
      }
    });
  };

  window.addEventListener("scroll", onScrollBoundary, { passive: true });

  cleanupSharedObserver = () => {
    observer?.disconnect();
    visibleRatios.clear();
    window.removeEventListener("scroll", onScrollBoundary);
    if (frame) window.cancelAnimationFrame(frame);
    cleanupSharedObserver = null;
  };
}

/**
 * Subscribes to the active viewport section using a single shared IntersectionObserver
 * instead of polling getBoundingClientRect() on every scroll frame.
 */
export function useActiveSection(): string {
  const [section, setSection] = useState(activeSection);

  useEffect(() => {
    listeners.add(setSection);
    ensureSharedObserver();

    return () => {
      listeners.delete(setSection);
      if (listeners.size === 0 && cleanupSharedObserver) {
        cleanupSharedObserver();
      }
    };
  }, []);

  return section;
}
