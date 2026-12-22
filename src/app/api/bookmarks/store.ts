import type { Binary } from "mongodb";
import type { Bookmark } from "@/lib/bookmarks";
import { getDb } from "@/lib/db";

type StoredBookmark = Omit<Bookmark, "_id"> & { bytes?: Binary };

export async function bookmarks() {
  return (await getDb()).collection<StoredBookmark>("bookmarks");
}

export const noCache = { "Cache-Control": "private, no-store", Vary: "Cookie" };

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: noCache });
}

export function unavailable() {
  return json({ error: "The gallery is temporarily unavailable." }, 503);
}
