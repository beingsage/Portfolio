import { userAgent } from "next/server";
import { getDb } from "@/lib/db";
import { isOwner, requireOwner, sameOrigin } from "@/lib/owner";
import { visitDetails } from "@/lib/visits";

const pageSize = 20;
let minute = 0;
let writes = 0;

export async function POST(request: Request) {
  const { headers } = request;
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const length = Number(headers.get("content-length"));
  if (!headers.get("content-type")?.startsWith("application/json") ||
      !(length > 0 && length <= 2048)) return new Response(null, { status: 400 });
  const { device, browser, os, isBot } = userAgent(request);
  if (isBot || headers.get("dnt") === "1" || headers.get("sec-gpc") === "1" || !process.env.MONGODB_URI) {
    return new Response(null, { status: 204 });
  }
  // Bound the write rate per instance without retaining network addresses.
  const current = Math.floor(Date.now() / 60000);
  if (minute !== current) {
    minute = current;
    writes = 0;
  }
  if (++writes > 300) return new Response(null, { status: 429 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return new Response(null, { status: 400 });
  try {
    if (await isOwner()) return new Response(null, { status: 204 });
    const country = process.env.VERCEL === "1" && headers.get("x-vercel-ip-country");
    await (await getDb()).collection("visits").insertOne({
      at: new Date(),
      device: device.type || (os.name ? "desktop" : "unknown"),
      model: [device.vendor, device.model].filter(Boolean).join(" ").slice(0, 60),
      browser: [browser.name, browser.major].filter(Boolean).join(" ").slice(0, 60),
      os: [os.name, os.version?.split(".")[0]].filter(Boolean).join(" ").slice(0, 60),
      country: country && /^[A-Z]{2}$/.test(country) ? country : "",
      ...visitDetails(body),
    });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}

export async function GET(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  const requested = Number(new URL(request.url).searchParams.get("page"));
  try {
    const collection = (await getDb()).collection("visits");
    const recent = { at: { $gte: new Date(Date.now() - 30 * 86400000) } };
    const devices = await collection.aggregate<{ _id: string; count: number }>([
      { $match: recent },
      { $group: { _id: "$device", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]).toArray();
    const total = devices.reduce((sum, group) => sum + group.count, 0);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(pages, Math.max(1, Math.floor(requested) || 1));
    const visits = await collection.find(recent, { projection: { _id: 0 } })
      .sort({ at: -1 }).skip((page - 1) * pageSize).limit(pageSize).toArray();
    return Response.json({ visits, devices, total, page, pages }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "Could not load the visitor report." }, { status: 503 });
  }
}
