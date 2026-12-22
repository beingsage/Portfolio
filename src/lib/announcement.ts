export const destinations = {
  "project-gallery": "Browse all projects",
  gallery: "Explore the gallery",
  map: "See my activity",
  contact: "Get in touch",
  meeting: "Book a meeting",
};

export type Announcement = { title: string; message: string; target: keyof typeof destinations };
export const welcome: Announcement = {
  title: "The project gallery is open",
  message: "Search my public repositories by name, topic or language.",
  target: "project-gallery",
};

export function readAnnouncement(input: unknown): Announcement | null {
  if (!input || typeof input !== "object") return null;
  const { title, message, target } = input as Announcement;
  if (typeof title !== "string" || !title.trim() || title.length > 60 ||
      typeof message !== "string" || !message.trim() || message.length > 200 ||
      typeof target !== "string" || !Object.hasOwn(destinations, target)) return null;
  return { title: title.trim(), message: message.trim(), target };
}
