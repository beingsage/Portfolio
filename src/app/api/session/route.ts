import { endSession, isConfigured, sameOrigin, startSession, validKey } from "@/lib/owner";

const fail = (error: string, status: number) => Response.json({ error }, { status });
let attempts = 0;
let resetAt = 0;

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("Invalid request origin.", 403);
  if (!isConfigured()) return fail("Studio access is not configured.", 503);
  if (Date.now() >= resetAt) {
    resetAt = Date.now() + 60_000;
    attempts = 0;
  }
  if (++attempts > 15) return fail("Please wait a minute before trying again.", 429);
  const length = Number(request.headers.get("content-length"));
  if (!(length > 0 && length <= 2048)) return fail("Request too large.", 413);
  const body = await request.json().catch(() => null);
  if (!validKey(body?.key)) return fail("Incorrect owner key.", 401);
  try {
    await startSession(request.headers.get("origin")!.startsWith("https://"));
    return new Response(null, { status: 204 });
  } catch {
    return fail("Could not start a session. Check the MongoDB connection.", 503);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("Invalid request origin.", 403);
  try {
    await endSession();
    return new Response(null, { status: 204 });
  } catch {
    return fail("Could not end this session. Please try again.", 503);
  }
}
