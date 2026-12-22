import { ObjectId } from "mongodb";
import { previewType } from "@/lib/bookmarks";
import { requireOwner } from "@/lib/owner";
import { bookmarks, json, noCache, unavailable } from "../store";

type Context = { params: Promise<{ id: string }> };
const missing = () => json({ error: "Bookmark not found." }, 404);

export async function GET(request: Request, { params }: Context) {
  const owner = new URL(request.url).searchParams.get("owner") === "1";
  if (owner) {
    const denied = await requireOwner(request);
    if (denied) return denied;
  }
  const { id } = await params;
  if (!ObjectId.isValid(id)) return missing();

  try {
    const item = await (await bookmarks()).findOne(
      { _id: new ObjectId(id), ...(owner ? {} : { public: true }) },
      { projection: { file: 1, bytes: 1 } },
    );
    if (!item?.bytes || !item.file) return missing();
    const bytes = new Uint8Array(item.bytes.value());
    const type = previewType(bytes);
    const name = encodeURIComponent(item.file.name).replaceAll("'", "%27");
    return new Response(bytes, {
      headers: {
        ...noCache,
        "Content-Type": type ?? "application/octet-stream",
        "Content-Disposition": `${type ? "inline" : "attachment"}; filename*=UTF-8''${name}`,
        "Content-Security-Policy": "default-src 'none'; sandbox",
        "Cross-Origin-Resource-Policy": "same-origin",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return unavailable();
  }
}

export async function PATCH(request: Request, { params }: Context) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  const { id } = await params;
  if (!ObjectId.isValid(id)) return missing();
  const body = await request.json().catch(() => null);
  if (typeof body?.public !== "boolean") return json({ error: "Choose public or private." }, 400);

  try {
    const result = await (await bookmarks()).updateOne({ _id: new ObjectId(id) }, { $set: { public: body.public } });
    return result.matchedCount ? json({ public: body.public }) : missing();
  } catch {
    return unavailable();
  }
}

export async function DELETE(request: Request, { params }: Context) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  const { id } = await params;
  if (!ObjectId.isValid(id)) return missing();

  try {
    const result = await (await bookmarks()).deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount ? new Response(null, { status: 204, headers: noCache }) : missing();
  } catch {
    return unavailable();
  }
}
