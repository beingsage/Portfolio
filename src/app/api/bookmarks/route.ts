import { Binary, ObjectId } from "mongodb";
import { isBookmarkKind, maxBookmarkBytes, parseBookmark } from "@/lib/bookmarks";
import { requireOwner } from "@/lib/owner";
import { bookmarks, json, unavailable } from "./store";

const pageSize = 6;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const owner = params.get("owner") === "1";
  if (owner) {
    const denied = await requireOwner(request);
    if (denied) return denied;
  }

  const after = params.get("after");
  const kind = params.get("kind");
  const query = params.get("q")?.trim();
  if (after && !ObjectId.isValid(after)) return json({ error: "Invalid page." }, 400);
  if (kind !== null && !isBookmarkKind(kind)) return json({ error: "Invalid bookmark type." }, 400);
  if (query && (query.length > 100 || query.includes("\0"))) return json({ error: "Invalid search." }, 400);

  try {
    // Scope in MongoDB before filtering or paging. Never serialize upload bytes into the list.
    const search = query ? new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") : null;
    const records = await (await bookmarks()).find({
      ...(owner ? {} : { public: true }),
      ...(after && { _id: { $lt: new ObjectId(after) } }),
      ...(kind && { kind }),
      ...(search && { $or: [{ title: search }, { text: search }, { url: search }, { "file.name": search }] }),
    }, {
      projection: { title: 1, text: 1, url: 1, file: 1, kind: 1, public: 1 },
      sort: { _id: -1 },
      limit: pageSize + 1,
    }).toArray();
    return json({
      items: records.slice(0, pageSize),
      next: records.length > pageSize ? records[pageSize - 1]._id : null,
    });
  } catch {
    return unavailable();
  }
}

export async function POST(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;

  if (Number(request.headers.get("content-length")) > maxBookmarkBytes + 100_000) {
    return json({ error: "Choose a file up to 4 MiB." }, 413);
  }
  const data = await request.formData().catch(() => null);
  if (!data) return json({ error: "Invalid bookmark form." }, 400);
  const parsed = await parseBookmark(data);
  if ("error" in parsed) return json({ error: parsed.error }, 400);

  try {
    const { item, bytes } = parsed;
    const result = await (await bookmarks()).insertOne({
      ...item,
      ...(bytes && { bytes: new Binary(bytes) }),
    });
    return json({ ...item, _id: result.insertedId }, 201);
  } catch {
    return unavailable();
  }
}
