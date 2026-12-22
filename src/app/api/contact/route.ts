import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { sanitizeInput, validateContactForm } from "@/lib/validation";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  hp?: unknown;
};

function json(body: { error: string }, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 10_000) return json({ error: "Message is too large." }, 413);

  let payload: ContactPayload;
  try {
    payload = await request.json() as ContactPayload;
  } catch {
    return json({ error: "Invalid contact form submission." }, 400);
  }

  if (typeof payload.hp === "string" && payload.hp.trim()) {
    return NextResponse.json({ success: true });
  }

  if (
    typeof payload.name !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.message !== "string"
  ) {
    return json({ error: "Please provide your name, email, and message." }, 400);
  }

  const contact = {
    name: sanitizeInput(payload.name),
    email: sanitizeInput(payload.email),
    message: sanitizeInput(payload.message),
  };
  const validation = validateContactForm(contact);
  if (!validation.valid) {
    return json({ error: Object.values(validation.errors)[0] || "Please check your message." }, 400);
  }

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  if (formspreeId === "your_formspree_form_id_here") {
    return json({ error: "Contact form delivery is not configured. Please email me directly." }, 503);
  }
  const { personal } = await getPortfolioContent();
  const endpoint = formspreeId
    ? `https://formspree.io/f/${formspreeId}`
    : `https://formsubmit.co/ajax/${personal.email}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...contact,
        _subject: `New Portfolio Message from ${contact.name}`,
        _replyto: contact.email,
        _template: "table",
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const data: { success?: boolean | string; ok?: boolean; message?: string } =
      await response.json().catch(() => ({}));
    const accepted =
      data.success === true ||
      data.success === "true" ||
      data.ok === true ||
      data.message?.includes("Activation");

    if (response.ok && accepted) return NextResponse.json({ success: true });
    console.error("Contact form provider rejected a submission:", response.status, data.message);
    return json({ error: "The message service could not accept your message. Please try again later." }, 502);
  } catch (error) {
    console.error("Contact form delivery request failed:", error);
    return json({ error: "Could not reach the message service. Please try again later or email me directly." }, 502);
  }
}
