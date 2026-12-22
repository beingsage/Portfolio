import assert from "node:assert/strict";
import test from "node:test";
import { mapStart, parseActivity, shiftDay, todayInIndia, usedCapacity } from "../src/lib/activity.ts";

const today = "2026-12-22";
const entry = { date: today, focus: "Indexing documents", hours: 2.25, capacity: 8 };

test("activity dates change at midnight in India", () => {
  assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31");
  assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01");
});

test("the map always starts on Monday and adjacent pages have no gaps", () => {
  assert.equal(shiftDay("2024-03-01", -1), "2024-02-29");
  for (let i = 0; i < 7; i++) {
    const end = shiftDay(today, i);
    const start = mapStart(end);
    assert.equal(new Date(start).getUTCDay(), 1);
    assert.equal(shiftDay(mapStart(shiftDay(start, -1)), 26 * 7), start);
    assert.ok(shiftDay(start, 25 * 7) <= end && shiftDay(start, 26 * 7) > end);
  }
});

test("the public log accepts only a real day, a note and quarter hours", () => {
  assert.deepEqual(parseActivity({ ...entry, focus: " Indexing documents ", private: true }, today), entry);
  for (const invalid of [
    { date: "2026-02-29" }, { date: "2026-13-01" }, { date: "2026-12-23" }, { date: { $gt: "" } },
    { focus: " " }, { focus: "x".repeat(241) }, { hours: 1.2 }, { hours: "1" },
    { capacity: -1 }, { capacity: 25 }, { hours: NaN },
  ]) assert.equal(parseActivity({ ...entry, ...invalid }, today), null);
});

test("capacity readout handles rest days, fractional hours and overtime", () => {
  assert.equal(usedCapacity(entry), 28);
  assert.equal(usedCapacity({ hours: 0, capacity: 0 }), 0);
  assert.equal(usedCapacity({ hours: 3, capacity: 0 }), 100);
  assert.equal(usedCapacity({ hours: 9, capacity: 8 }), 100);
});
