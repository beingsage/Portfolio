export function openBooking() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("portfolio:booking-open"));
}
