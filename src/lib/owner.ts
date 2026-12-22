import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";

const cookie = "portfolio-owner";
const duration = 8 * 60 * 60;

export function isConfigured() {
  return Boolean(process.env.MONGODB_URI && (process.env.PORTFOLIO_OWNER_KEY?.length ?? 0) >= 32);
}

export function validKey(input: unknown) {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return isConfigured() && typeof input === "string" &&
    timingSafeEqual(hash(input), hash(process.env.PORTFOLIO_OWNER_KEY!));
}

// Rotating the owner key also invalidates outstanding sessions.
function sessionId(token: string) {
  return createHmac("sha256", process.env.PORTFOLIO_OWNER_KEY!).update(token).digest("hex");
}

async function sessions() {
  return (await getDb()).collection<{ _id: string; expiresAt: Date }>("sessions");
}

export async function startSession(secure: boolean) {
  const token = randomBytes(32).toString("hex");
  await (await sessions()).insertOne({
    _id: sessionId(token),
    expiresAt: new Date(Date.now() + duration * 1000),
  });
  (await cookies()).set(cookie, token, {
    path: "/", maxAge: duration, httpOnly: true, sameSite: "strict", secure,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookie)?.value;
  try {
    if (token && isConfigured()) await (await sessions()).deleteOne({ _id: sessionId(token) });
  } finally {
    jar.delete(cookie);
  }
}

export async function isOwner(): Promise<boolean> {
  const token = (await cookies()).get(cookie)?.value;
  if (!token || !isConfigured() || !/^[a-f0-9]{64}$/.test(token)) return false;
  return Boolean(await (await sessions()).findOne({
    _id: sessionId(token), expiresAt: { $gt: new Date() },
  }));
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  try {
    return !!origin && new URL(origin).host === request.headers.get("host") &&
      [null, "same-origin"].includes(request.headers.get("sec-fetch-site"));
  } catch {
    return false;
  }
}

export async function requireOwner(request: Request): Promise<Response | null> {
  if (request.method !== "GET" && !sameOrigin(request)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }
  try {
    if (await isOwner()) return null;
    return Response.json({ error: "Please sign in to the studio." }, { status: 401 });
  } catch {
    return Response.json({ error: "Could not verify your session." }, { status: 503 });
  }
}
