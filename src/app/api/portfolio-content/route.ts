import { getDb } from "@/lib/db";
import { getPortfolioContent, normalizePortfolioContent } from "@/lib/portfolio-content";
import { requireOwner } from "@/lib/owner";

const maxContentBytes = 1_000_000;

export async function GET() {
  const content = await getPortfolioContent();
  return Response.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxContentBytes) {
    return Response.json({ error: "Portfolio content is too large to save." }, { status: 413 });
  }

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Missing portfolio content." }, { status: 400 });
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxContentBytes) {
      await reader.cancel();
      return Response.json({ error: "Portfolio content is too large to save." }, { status: 413 });
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let submitted: unknown;
  try {
    submitted = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return Response.json({ error: "Portfolio content must be valid JSON." }, { status: 400 });
  }
  if (typeof submitted !== "object" || submitted === null || Array.isArray(submitted)) {
    return Response.json({ error: "Portfolio content must be an object." }, { status: 400 });
  }

  const content = normalizePortfolioContent(submitted);
  try {
    await (await getDb())
      .collection<{ _id: "current"; content: ReturnType<typeof normalizePortfolioContent>; updatedAt: Date }>("portfolio-content")
      .updateOne(
      { _id: "current" },
      { $set: { content, updatedAt: new Date() } },
      { upsert: true },
    );
    return Response.json(content, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Could not save portfolio content:", error);
    return Response.json({ error: "Could not save portfolio content. Please try again." }, { status: 503 });
  }
}
