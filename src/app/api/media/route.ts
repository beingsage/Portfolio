import { Binary, ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { requireOwner } from "@/lib/owner";

const maxUploadBytes = 12 * 1024 * 1024;
const allowedTypes = new Set([
  "image/avif",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
  "video/webm",
  "application/pdf",
]);

type StoredMedia = {
  _id: ObjectId;
  name: string;
  type: string;
  bytes: Binary;
  createdAt: Date;
};

function mediaCollection() {
  return getDb().then((db) => db.collection<StoredMedia>("portfolio-media"));
}

export async function GET(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  try {
    const items = await (await mediaCollection()).find({}, {
      projection: { bytes: 0 },
      sort: { createdAt: -1 },
      limit: 100,
    }).toArray();
    return Response.json({
      items: items.map(({ _id, name, type, createdAt }) => ({
        id: _id.toHexString(),
        name,
        type,
        url: `/api/media/${_id.toHexString()}`,
        createdAt,
      })),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Could not list portfolio media:", error);
    return Response.json({ error: "Could not load uploaded media." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  if (Number(request.headers.get("content-length") || 0) > maxUploadBytes + 100_000) {
    return Response.json({ error: "Media files must be 12 MiB or smaller." }, { status: 413 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "Choose an image, video or PDF to upload." }, { status: 400 });
  }
  if (file.size === 0 || file.size > maxUploadBytes) {
    return Response.json({ error: "Media files must be between 1 byte and 12 MiB." }, { status: 413 });
  }
  if (!allowedTypes.has(file.type)) {
    return Response.json({ error: "Supported files are JPEG, PNG, WebP, GIF, AVIF, MP4, WebM and PDF." }, { status: 415 });
  }

  try {
    const id = new ObjectId();
    await (await mediaCollection()).insertOne({
      _id: id,
      name: file.name.replace(/[\r\n"]/g, "").slice(0, 180) || "portfolio-media",
      type: file.type,
      bytes: new Binary(Buffer.from(await file.arrayBuffer())),
      createdAt: new Date(),
    });
    return Response.json({ url: `/api/media/${id.toHexString()}` }, { status: 201 });
  } catch (error) {
    console.error("Could not store portfolio media:", error);
    return Response.json({ error: "Could not store this media file. Please try again." }, { status: 503 });
  }
}
