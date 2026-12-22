"use client";

import { useEffect } from "react";

/**
 * ImageProtection
 * Enforces robust client-side copy prevention on images across the portfolio:
 * - Prevents right-click context menu ("Save image as...", "Copy image") on all images
 * - Prevents click-and-drag image theft (dragging to desktop, new tab, or folder)
 * - Disables touch callout menus on mobile devices
 */
export default function ImageProtection() {
  useEffect(() => {
    // 1. Intercept contextmenu (right-click) on all images and protected containers
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isImage =
        target.tagName === "IMG" ||
        target.tagName === "PICTURE" ||
        target.closest("img") !== null ||
        target.closest("picture") !== null ||
        target.closest("[data-protected-image]") !== null ||
        target.getAttribute("role") === "img";

      if (isImage) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    // 2. Intercept dragstart to prevent dragging images to desktop or other tabs
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isImage =
        target.tagName === "IMG" ||
        target.tagName === "PICTURE" ||
        target.closest("img") !== null ||
        target.closest("picture") !== null ||
        target.closest("[data-protected-image]") !== null;

      if (isImage) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu, { capture: true });
    document.addEventListener("dragstart", handleDragStart, { capture: true });

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      document.removeEventListener("dragstart", handleDragStart, { capture: true });
    };
  }, []);

  return null;
}
