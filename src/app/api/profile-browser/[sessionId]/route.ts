import { actOnProfileBrowser, closeProfileBrowser, getProfileBrowser, parseBrowserAction } from "@/lib/profile-browser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ sessionId: string }> };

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

export async function GET(request: Request, { params }: RouteContext) {
  if (!localRequest(request)) return Response.json({ error: "This local browser session is not available from this origin." }, { status: 403 });
  const { sessionId } = await params;
  const session = getProfileBrowser(sessionId);
  if (!session) return Response.json({ error: "Profile browser session expired." }, { status: 404 });

  try {
    const screenshot = await session.page.screenshot({ type: "jpeg", quality: 72, timeout: 10_000 });
    return new Response(new Uint8Array(screenshot), {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Content-Type": "image/jpeg",
        "X-Profile-Url": encodeURIComponent(session.page.url()),
        "X-Profile-Title": encodeURIComponent(await session.page.title().catch(() => "")),
      },
    });
  } catch (error) {
    console.error("Could not capture the local profile browser.", error);
    return Response.json({ error: "The profile browser view could not be captured." }, { status: 503 });
  }
}

export async function POST(request: Request, { params }: RouteContext) {
  if (!localRequest(request)) return Response.json({ error: "This local browser session is not available from this origin." }, { status: 403 });
  const { sessionId } = await params;

  try {
    const action = parseBrowserAction(await request.json());
    const result = await actOnProfileBrowser(sessionId, action);
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The browser action could not be completed.";
    console.error("Could not perform a local profile browser action.", error);
    const status = message.startsWith("Only HTTPS") || message.startsWith("Invalid") ||
      message.startsWith("Click position") || message.startsWith("This key") ||
      message.startsWith("Text input") ? 400 : 503;
    return Response.json({ error: message }, { status });
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  if (!localRequest(request)) return Response.json({ error: "This local browser session is not available from this origin." }, { status: 403 });
  const { sessionId } = await params;
  await closeProfileBrowser(sessionId);
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
