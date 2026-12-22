import { isActivityDate, mapStart, parseActivity, todayInIndia, type Activity } from "@/lib/activity";
import { getDb } from "@/lib/db";
import { requireOwner } from "@/lib/owner";

type ActivityRecord = Omit<Activity, "date"> & { _id: string };

async function log() {
  return (await getDb()).collection<ActivityRecord>("activity");
}

function unavailable() {
  return Response.json({ error: "The daily log is temporarily unavailable." }, { status: 503 });
}

export async function GET(request: Request) {
  const today = todayInIndia();
  const end = new URL(request.url).searchParams.get("end") ?? today;
  if (!isActivityDate(end, today)) {
    return Response.json({ error: "Choose today or an earlier date." }, { status: 400 });
  }

  try {
    const records = await (await log())
      .find({ _id: { $gte: mapStart(end), $lte: end } })
      .sort({ _id: -1 })
      .toArray();
    const entries = records.map(({ _id, focus, hours, capacity }) => ({ date: _id, focus, hours, capacity }));
    return Response.json({ today, entries }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return unavailable();
  }
}

export async function PUT(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;

  const entry = parseActivity(await request.json().catch(() => null), todayInIndia());
  if (!entry) {
    return Response.json({ error: "Check the date, focus and hours. Use quarter-hour increments from 0 to 24." }, { status: 400 });
  }

  try {
    const { date, ...values } = entry;
    // A calendar day is the unique key, including for simultaneous saves.
    await (await log()).updateOne({ _id: date }, { $set: values }, { upsert: true });
    return Response.json({ entry });
  } catch {
    return unavailable();
  }
}

export async function DELETE(request: Request) {
  const denied = await requireOwner(request);
  if (denied) return denied;

  const date = new URL(request.url).searchParams.get("date");
  if (!isActivityDate(date, todayInIndia())) {
    return Response.json({ error: "Choose a valid day to remove." }, { status: 400 });
  }

  try {
    await (await log()).deleteOne({ _id: date });
    return new Response(null, { status: 204 });
  } catch {
    return unavailable();
  }
}
