import test from "node:test";
import assert from "node:assert/strict";
import { workStatus } from "../src/lib/schedule.ts";
import { visitDetails, referrerHost } from "../src/lib/visits.ts";
import { readAnnouncement, welcome } from "../src/lib/announcement.ts";

test("the work badge uses weekdays and 09:00 to 18:00 in India", () => {
  const status = iso => workStatus(new Date(iso));
  assert.deepEqual(status("2026-12-21T03:29:59Z"), { working: false, time: "08:59" });
  assert.deepEqual(status("2026-12-21T03:30:00Z"), { working: true, time: "09:00" });
  assert.equal(status("2026-12-25T12:29:59Z").working, true);
  assert.equal(status("2026-12-25T12:30:00Z").working, false);
  assert.equal(status("2026-12-26T08:00:00Z").working, false);
  assert.equal(status("2026-12-27T08:00:00Z").working, false);
});

test("only approved announcement fields and destinations can be published", () => {
  assert.deepEqual(readAnnouncement({ ...welcome, extra: 123 }), welcome);
  for (const value of [null, {}, { message: "" }, { title: "   " }, { target: "toString" },
    { target: "javascript:alert(1)" }, { message: "x".repeat(201) },
    { mediaUrl: "//external.example/image.png" }, { mediaUrl: "javascript:alert(1)" },
    { mediaType: "iframe" }]) {
    assert.equal(readAnnouncement(value && Object.keys(value).length ? { ...welcome, ...value } : value), null);
  }
  const legacy = { title: "Legacy", message: "Previously saved announcement", target: "gallery" };
  assert.deepEqual(readAnnouncement(legacy), { ...legacy, mediaUrl: welcome.mediaUrl, mediaType: welcome.mediaType });
});

test("visitor report strips paths, credentials, query strings, IP literals and unlisted fields", () => {
  assert.deepEqual(visitDetails({
    source: "https://user:pass@example.com/private?a=token#details",
    viewport: [381, 760], screen: [1080, 1920], language: "en-IN", ip: "192.0.2.1",
    name: "Person", theme: "dark", timezone: "Asia/Kolkata", touch: true,
  }), {
    source: "example.com", viewport: "400 × 800", screen: "1100 × 1950",
    language: "en-IN", theme: "dark", timezone: "Asia/Kolkata", touch: true,
  });
  for (const value of [null, "javascript:alert(1)", "http://127.0.0.1", "https://[::1]", "invalid"]) {
    assert.equal(referrerHost(value), "");
  }
  assert.equal(visitDetails({ screen: [-1, 9e8] }).screen, "");
  assert.equal(visitDetails({ timezone: { $gt: "" } }).timezone, "");
});
