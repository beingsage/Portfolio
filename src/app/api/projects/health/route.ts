export type ProjectCheck = {
  status: "healthy" | "failed" | "unreachable" | "invalid";
  httpStatus?: number;
  latencyMs?: number;
};

export type ProjectHealth = {
  checkedAt: string;
  checks: Record<string, ProjectCheck>;
};

async function checkEndpoint(endpoint: unknown): Promise<ProjectCheck> {
  if (typeof endpoint !== "string" || !URL.canParse(endpoint)) return { status: "invalid" };
  const url = new URL(endpoint);
  if (url.protocol !== "https:" || url.username || url.password) return { status: "invalid" };

  const start = performance.now();
  try {
    const response = await fetch(url, {
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(4000),
    });
    const latencyMs = Math.round(performance.now() - start);
    // Health checks use only the HTTP status. Never forward endpoint URLs or bodies.
    await response.body?.cancel();
    return { status: response.ok ? "healthy" : "failed", httpStatus: response.status, latencyMs };
  } catch {
    return { status: "unreachable" };
  }
}

async function checkProjects(config: string): Promise<ProjectHealth> {
  const endpoints = JSON.parse(config);
  if (!endpoints || typeof endpoints !== "object" || Array.isArray(endpoints)) {
    throw new Error("Invalid health check configuration");
  }

  const checks = await Promise.all(Object.entries(endpoints).map(async ([name, endpoint]) =>
    [name.toLowerCase(), await checkEndpoint(endpoint)] as const
  ));
  return { checks: Object.fromEntries(checks), checkedAt: new Date().toISOString() };
}

// Coalesce concurrent visitors and limit probes to once per minute per server.
let batch: { config: string; expires: number; result: Promise<ProjectHealth> } | undefined;

export async function GET() {
  const config = process.env.PROJECT_HEALTH_URLS?.trim() || "{}";
  if (!batch || batch.config !== config || Date.now() >= batch.expires) {
    batch = { config, expires: Date.now() + 60_000, result: checkProjects(config) };
  }
  try {
    return Response.json(await batch.result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Project monitoring unavailable" }, { status: 503 });
  }
}
