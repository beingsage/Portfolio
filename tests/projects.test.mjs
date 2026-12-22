import test from "node:test";
import assert from "node:assert/strict";
import { GET as getHealth } from "../src/app/api/projects/health/route.ts";
import { GET as getProjects } from "../src/app/api/projects/route.ts";

function setEndpoints(t, value) {
  const previous = process.env.PROJECT_HEALTH_URLS;
  process.env.PROJECT_HEALTH_URLS = value;
  t.after(() => {
    if (previous == null) delete process.env.PROJECT_HEALTH_URLS;
    else process.env.PROJECT_HEALTH_URLS = previous;
  });
}

test("no configuration leaves all projects in template mode with no probes", async (t) => {
  setEndpoints(t, "");
  const fetch = t.mock.method(global, "fetch", () => { throw new Error("Unexpected probe"); });
  const response = await getHealth();
  assert.deepEqual((await response.json()).checks, {});
  assert.equal(fetch.mock.callCount(), 0);
});

test("only operator-configured endpoints are probed and each has a separate result", async (t) => {
  setEndpoints(t, JSON.stringify({
    one_AI: "https://healthy.example.org/health?token=secret",
    neuro_rag: "https://busy.example.org/status",
    "AI-PRATICE": "https://offline.example.org/ready",
    gallery: "data:text/plain,ok",
  }));
  const fetch = t.mock.method(global, "fetch", async (url, options) => {
    assert.equal(options.redirect, "manual");
    assert.ok(options.signal);
    if (url.hostname === "offline.example.org") throw new Error("Network error");
    return new Response("private response", { status: url.hostname === "healthy.example.org" ? 200 : 503 });
  });

  const [response, concurrentResponse] = await Promise.all([getHealth(), getHealth()]);
  assert.equal(fetch.mock.callCount(), 3);
  const data = await response.json();
  assert.deepEqual(await concurrentResponse.json(), data);
  assert.equal(data.checks.one_ai.status, "healthy");
  assert.ok(data.checks.one_ai.latencyMs >= 0);
  assert.equal(data.checks.neuro_rag.httpStatus, 503);
  assert.equal(data.checks.neuro_rag.status, "failed");
  assert.equal(data.checks["ai-pratice"].status, "unreachable");
  assert.equal(data.checks.gallery.status, "invalid");
  assert.doesNotMatch(JSON.stringify(data), /secret|example\.org|private response/);
});

test("invalid monitoring config never reports a live or sample success", async (t) => {
  setEndpoints(t, "bad-json");
  assert.equal((await getHealth()).status, 503);
});

test("gallery excludes the three pinned projects, forks and archives even if CI is unavailable", async (t) => {
  const names = ["One_AI", "neuro_rag", "ai-pratice", "Another", "Fork", "Archive"];
  t.mock.method(global, "fetch", async (url) => {
    if (url.includes("/actions/")) throw new Error("Actions unavailable");
    return Response.json(names.map((name) => ({ name, fork: name === "Fork", archived: name === "Archive" })));
  });

  const response = await getProjects();
  const { gallery, pinned } = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(pinned.map(({ name }) => name), names.slice(0, 3));
  assert.deepEqual(gallery.map(({ name }) => name), ["Another"]);
});
