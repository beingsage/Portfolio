import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import type { Binary } from "mongodb";

type StoredMedia = {
  _id: ObjectId;
  name: string;
  type: string;
  bytes: Binary;
};

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return Response.json({ error: "Media not found." }, { status: 404 });
  }
  try {
    const media = await (await getDb())
      .collection<StoredMedia>("portfolio-media")
      .findOne({ _id: new ObjectId(id) });
    if (!media) return Response.json({ error: "Media not found." }, { status: 404 });

    const body = Buffer.from(media.bytes.buffer).subarray(0, media.bytes.position);
    return new Response(body, {
      headers: {
        "Content-Type": media.type,
        "Content-Length": String(media.bytes.position),
        "Content-Disposition": `inline; filename="${media.name.replace(/[\r\n"]/g, "")}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Could not load portfolio media:", error);
    return Response.json({ error: "Media is temporarily unavailable." }, { status: 503 });
  }
}
