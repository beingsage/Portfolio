import type { ContactInput } from "@/lib/validation";

type ContactMessage = Pick<ContactInput, "name" | "email" | "message" | "hp">;

export async function sendContactMessage(message: ContactMessage) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(message),
  });
  const data: { error?: string } = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Could not send your message. Please try again.");
  }
}
