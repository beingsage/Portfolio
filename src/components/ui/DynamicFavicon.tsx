"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/lib/useActiveSection";

const SECTION_TITLES: Record<string, string> = {
  home: "Sujal Srivastava | Applied AI Engineer",
  "beyond-the-code": "Profile | Sujal Srivastava",
  about: "About | Sujal Srivastava",
  skills: "Skills | Sujal Srivastava",
  projects: "Projects | Sujal Srivastava",
  gallery: "Resource gallery | Sujal Srivastava",
  map: "My map | Sujal Srivastava",
  experience: "Experience | Sujal Srivastava",
  contact: "Contact | Sujal Srivastava",
};

export default function DynamicFavicon() {
  const activeSection = useActiveSection();
  const activeSectionRef = useRef(activeSection);
  const isWelcomingRef = useRef(false);

  useEffect(() => {
    activeSectionRef.current = activeSection;
    if (document.hidden || isWelcomingRef.current) return;
    document.title = SECTION_TITLES[activeSection] || SECTION_TITLES.home;
  }, [activeSection]);

  useEffect(() => {
    const svgIconLink = document.querySelector<HTMLLinkElement>("link[type='image/svg+xml']");
    if (svgIconLink) {
      svgIconLink.href = "/favicon.svg?v=2";
    }

    let welcomeTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (welcomeTimeout) clearTimeout(welcomeTimeout);
        isWelcomingRef.current = false;
        document.title = "Come back soon | Sujal Srivastava";
      } else {
        isWelcomingRef.current = true;
        document.title = "Welcome back | Sujal Srivastava";

        welcomeTimeout = setTimeout(() => {
          isWelcomingRef.current = false;
          document.title =
            SECTION_TITLES[activeSectionRef.current] || SECTION_TITLES.home;
        }, 1800);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (welcomeTimeout) clearTimeout(welcomeTimeout);
    };
  }, []);

  return null;
}
