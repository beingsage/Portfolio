export const destinations = {
  "project-gallery": "Browse all projects",
  gallery: "Explore the gallery",
  map: "See my activity",
  contact: "Get in touch",
  meeting: "Book a meeting",
};

export type Announcement = {
  title: string;
  message: string;
  target: keyof typeof destinations;
  mediaUrl: string;
  mediaType: "image" | "video";
};

export const welcome: Announcement = {
  title: "The project gallery is open",
  message: "Search my public repositories by name, topic or language.",
  target: "project-gallery",
  mediaUrl: "/media/karma-announcement.png",
  mediaType: "image",
};

function isDestination(value: string): value is keyof typeof destinations {
  return Object.hasOwn(destinations, value);
}

function validMediaUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim() || value.length > 500 || /[\u0000-\u001f\\]/.test(value)) return false;
  const url = value.trim();
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    const parsed = new URL(url);
    return (parsed.protocol === "https:" || parsed.protocol === "http:") && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function readAnnouncement(input: unknown): Announcement | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const value = input as Record<string, unknown>;
  const { title, message, target } = value;
  const mediaUrl = value.mediaUrl === undefined ? welcome.mediaUrl : value.mediaUrl;
  const mediaType = value.mediaType === undefined ? welcome.mediaType : value.mediaType;
  if (typeof title !== "string" || !title.trim() || title.length > 60 ||
      typeof message !== "string" || !message.trim() || message.length > 200 ||
      typeof target !== "string" || !isDestination(target) ||
      !validMediaUrl(mediaUrl) || (mediaType !== "image" && mediaType !== "video")) return null;
  return { title: title.trim(), message: message.trim(), target, mediaUrl: mediaUrl.trim(), mediaType };
}
