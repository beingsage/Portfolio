/**
 * Invokes `onEnter` once when `el` comes within `rootMargin` of the viewport.
 * Returns a cleanup function that disconnects the observer.
 */
export function observeNearViewport(
  el: Element | null,
  onEnter: () => void,
  rootMargin = "600px 0px"
): () => void {
  if (!el) return () => {};

  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    onEnter();
    return () => {};
  }

  let triggered = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!triggered && entries.some((entry) => entry.isIntersecting)) {
        triggered = true;
        observer.disconnect();
        onEnter();
      }
    },
    { rootMargin }
  );

  observer.observe(el);
  return () => observer.disconnect();
}
