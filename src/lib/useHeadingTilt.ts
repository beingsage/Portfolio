import { gsap } from "@/lib/gsap";

/**
 * Attaches lightweight GPU-composited 3D mouse-tilt to a heading element using gsap.quickTo
 * so mousemove updates never allocate new tweens or force layout on every frame.
 */
export function attachHeadingTilt(
  headingEl: HTMLElement | null,
  maxDeg = 14
): () => void {
  if (!headingEl || typeof window === "undefined") return () => {};
  if (window.matchMedia("(pointer: coarse)").matches) return () => {};

  gsap.set(headingEl, { transformPerspective: 1000 });
  const rotateYTo = gsap.quickTo(headingEl, "rotateY", {
    duration: 0.35,
    ease: "power2.out",
  });
  const rotateXTo = gsap.quickTo(headingEl, "rotateX", {
    duration: 0.35,
    ease: "power2.out",
  });

  let cachedRect: DOMRect | null = null;

  const onMouseEnter = () => {
    cachedRect = headingEl.getBoundingClientRect();
  };

  const onMouseMove = (ev: MouseEvent) => {
    const rect = cachedRect ?? headingEl.getBoundingClientRect();
    cachedRect = rect;
    const x = (ev.clientX - rect.left) / rect.width - 0.5;
    const y = (ev.clientY - rect.top) / rect.height - 0.5;
    rotateYTo(x * maxDeg);
    rotateXTo(-y * maxDeg);
  };

  const onMouseLeave = () => {
    cachedRect = null;
    rotateYTo(0);
    rotateXTo(0);
  };

  headingEl.addEventListener("mouseenter", onMouseEnter, { passive: true });
  headingEl.addEventListener("mousemove", onMouseMove, { passive: true });
  headingEl.addEventListener("mouseleave", onMouseLeave, { passive: true });

  return () => {
    headingEl.removeEventListener("mouseenter", onMouseEnter);
    headingEl.removeEventListener("mousemove", onMouseMove);
    headingEl.removeEventListener("mouseleave", onMouseLeave);
  };
}
