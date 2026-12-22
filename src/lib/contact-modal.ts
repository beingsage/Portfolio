export const CONTACT_OPEN_EVENT = "portfolio:contact-open";

export function openContact() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CONTACT_OPEN_EVENT));
  }
}
