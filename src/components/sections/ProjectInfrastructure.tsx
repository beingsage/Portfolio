"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";
import { Activity, ChevronDown, CircleCheck, CircleAlert, Network } from "lucide-react";
import type { ProjectHealth } from "@/app/api/projects/health/route";

export type HealthState = "loading" | "unavailable" | ProjectHealth;

export function useProjectHealth(section: RefObject<HTMLElement | null>) {
  const [health, setHealth] = useState<HealthState>("loading");
  const visible = useInView(section, { margin: "400px 0px" });

  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      clearTimeout(timer);
      if (document.hidden) return;
      try {
        const response = await fetch("/api/projects/health", { signal: controller.signal });
        if (!response.ok) throw new Error("Monitoring unavailable");
        const result: ProjectHealth = await response.json();
        if (controller.signal.aborted) return;
        setHealth(result);
        if (!Object.keys(result.checks).length) return;
      } catch {
        if (controller.signal.aborted) return;
        setHealth("unavailable");
      }
      timer = setTimeout(refresh, 60_000);
    }

    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [visible]);

  return health;
}

const templates = new Map([
  ["one_ai", { path: "Cloud events → LangGraph → MCP", latency: 142, uptime: "99.95%" }],
  ["neuro_rag", { path: "FastAPI → Memory service → Replay", latency: 86, uptime: "99.98%" }],
  ["ai-pratice", { path: "Queue → Sandbox → Grader", latency: 178, uptime: "99.90%" }],
]);
const defaultTemplate = { path: "Gateway → Service → Storage", latency: 92, uptime: "99.95%" };

export default function ProjectInfrastructure({
  repository, health, compact = false,
}: {
  repository: string;
  health: HealthState;
  compact?: boolean;
}) {
  const key = repository.toLowerCase();
  const check = typeof health === "object" && Object.hasOwn(health.checks, key) ? health.checks[key] : null;
  const sample = typeof health === "object" && !check ? templates.get(key) ?? defaultTemplate : null;
  const badge = sample ? "Template data" : health === "loading" ? "Checking…" :
    !check || check.status === "invalid" ? "Unavailable" : check.status === "healthy" ? "Live · Healthy" :
    check.status === "failed" ? "Live · Failed" : "Live · Unreachable";

  const heading = (
    <>
      <Activity size={15} aria-hidden />
      <span className="flex-1 font-semibold">Infrastructure<span className="sr-only"> for {repository}</span></span>
      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
        {check && (check.status === "healthy"
          ? <CircleCheck size={13} className="text-emerald-600" aria-hidden />
          : <CircleAlert size={13} className="text-orange-600" aria-hidden />)}
        {badge}
      </span>
    </>
  );

  const body = sample ? (
    <>
      <div className="mt-3 flex items-center gap-2 text-xs">
        <Network size={14} className="shrink-0" aria-hidden />
        {sample.path}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-[var(--border)] pt-2.5 text-xs">
        <span>Response <strong className="font-mono">{sample.latency} ms</strong></span>
        <span>30d uptime <strong className="font-mono">{sample.uptime}</strong></span>
      </div>
    </>
  ) : typeof health === "object" && check && check.status !== "invalid" ? (
    <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[11px]">
      <span>{check.httpStatus ? `HTTP ${check.httpStatus} · ${check.latencyMs} ms` : "No response"}</span>
      <time dateTime={health.checkedAt}>Checked {new Date(health.checkedAt).toLocaleTimeString()}</time>
    </div>
  ) : null;

  const classes = "rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--ink)]";
  return compact && body ? (
    <details className={`group ${classes}`}>
      <summary className="flex cursor-pointer list-none items-center gap-2">
        {heading}
        <ChevronDown size={15} className="transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      {body}
    </details>
  ) : (
    <div className={classes + (compact ? "" : " min-h-[113px]")}>
      <div className="flex items-center gap-2">{heading}</div>
      {body}
    </div>
  );
}
