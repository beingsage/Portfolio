import test from "node:test";
import assert from "node:assert/strict";
import { maxBookmarkBytes, maxBookmarkText, parseBookmark, previewType } from "../src/lib/bookmarks.ts";

function parse(fields) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ title: "  Reference  ", ...fields })) data.set(key, value);
  return parseBookmark(data);
}

test("bookmarks default to private and only explicitly selected fields are saved", async () => {
  const fields = { kind: "note", text: "Ideas" };
  for (const extras of [{}, { public: "false" }, { public: "on" }, { published: "true", url: "https://example.org" }]) {
    assert.deepEqual((await parse({ ...fields, ...extras })).item, { ...fields, title: "Reference", public: false });
  }
  assert.equal((await parse({ ...fields, public: "true" })).item.public, true);
});

test("links reject active content, invalid addresses and credentials, and recognize YouTube", async () => {
  for (const url of ["", "//example.org", "javascript:alert(1)", "data:text/html,example", "https://user:pass@host.test"]) {
    assert.ok((await parse({ kind: "link", url })).error);
  }
  for (const url of ["https://youtu.be/abc", "https://www.youtube.com/watch?v=abc"]) {
    assert.equal((await parse({ kind: "link", url })).item.kind, "video");
  }
  assert.equal((await parse({ kind: "link", url: "https://fakeyoutube.com" })).item.kind, "link");
});

test("scripts preserve whitespace and markup as plain text, malformed submissions fail", async () => {
  const text = "  <script>example()</script>\n";
  assert.equal((await parse({ kind: "script", text })).item.text, text);
  for (const fields of [
    { kind: "script", text: "    " }, { kind: "note", text: "a".repeat(maxBookmarkText + 1) },
    { kind: "note", title: " ", text }, { kind: "toString", text }, { kind: "diagram" },
    { kind: "file", file: new File([new Uint8Array(maxBookmarkBytes + 1)], "large.pdf") },
  ]) assert.ok((await parse(fields)).error);
});

test("raster previews use actual signatures and never trust a user-provided MIME type", async () => {
  const file = new File(["<svg onload='alert(1)'/>"], "fake.png", { type: "image/png" });
  assert.ok((await parse({ kind: "image", file })).error);
  const diagram = await parse({ kind: "diagram", file });
  assert.equal(diagram.item.file.preview, false);
  assert.equal(previewType(diagram.bytes), null);
  assert.equal(diagram.item.public, false);

  const png = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
  const image = await parse({ kind: "image", file: new File([png], "reference.png") });
  assert.deepEqual(image.bytes, png);
  assert.equal(image.item.file.preview, true);
  assert.equal(previewType(image.bytes), "image/png");
  assert.equal("bytes" in image.item, false);
});
