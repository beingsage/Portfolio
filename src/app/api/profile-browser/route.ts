import { createProfileBrowser, type BrowserProfile } from "@/lib/profile-browser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const platforms = new Set<BrowserProfile>(["GitHub", "Hashnode", "LinkedIn", "LeetCode", "YouTube"]);

function isBrowserProfile(value: unknown): value is BrowserProfile {
  return typeof value === "string" && platforms.has(value as BrowserProfile);
}

function localRequest(request: Request) {
  if (process.env.NODE_ENV === "production") return false;
  const expected = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  if (origin) return origin === expected;
  if (referer) {
    try {
      return new URL(referer).origin === expected;
    } catch {
      return false;
    }
  }
  return request.headers.get("sec-fetch-site") === "same-origin";
}

export async function POST(request: Request) {
  if (!localRequest(request)) return Response.json({ error: "The local profile browser is only available to this development origin." }, { status: 403 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The profile request must contain valid JSON." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Choose a supported profile." }, { status: 400 });
  }
  const platform = (body as { platform?: unknown }).platform;
  if (!isBrowserProfile(platform)) {
    return Response.json({ error: "Choose a supported profile." }, { status: 400 });
  }
  const requestedUrl = (body as { url?: unknown }).url;
  if (requestedUrl !== undefined &&
      (typeof requestedUrl !== "string" || requestedUrl.length > 2048)) {
    return Response.json({ error: "The profile URL is invalid." }, { status: 400 });
  }

  try {
    const session = await createProfileBrowser(platform, requestedUrl);
    return Response.json(session, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Could not start the local profile browser.", error);
    return Response.json({
      error: error instanceof Error ? error.message : "Could not start the local profile browser.",
    }, { status: 503 });
  }
}
