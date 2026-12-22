import { getDb } from "@/lib/db";
import { requireOwner } from "@/lib/owner";
import { readAnnouncement, welcome, type Announcement } from "@/lib/announcement";

async function notices() {
  return (await getDb()).collection<Announcement & { _id: string }>("announcements");
}

export async function GET() {
  try {
    const item = await (await notices()).findOne({ _id: "current" });
    return Response.json(readAnnouncement(item) ?? welcome);
  } catch {
    return Response.json(welcome, { status: 503 });
  }
}

export async function PUT(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;
  const content = readAnnouncement(await request.json().catch(() => null));
  if (!content) return Response.json({ error: "Enter a title, message and destination." }, { status: 400 });
  try {
    await (await notices()).updateOne({ _id: "current" }, { $set: content }, { upsert: true });
    return Response.json(content);
  } catch {
    return Response.json({ error: "Could not publish your announcement." }, { status: 503 });
  }
}
