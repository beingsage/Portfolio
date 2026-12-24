"use client";

import { useEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useInView } from "framer-motion";
import {
  Activity,
  Bell,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  LayoutDashboard,
  Network,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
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

    void refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [visible]);

  return health;
}

type DashboardTemplate = {
  path: string;
  latency: number;
  uptime: string;
  requests: string;
  errorRate: string;
  cpu: string;
  memory: string;
  requestTrend: number[];
  latencyTrend: number[];
};

const templates = new Map<string, DashboardTemplate>([
  ["one_ai", {
    path: "Cloud events → LangGraph → MCP",
    latency: 142,
    uptime: "99.95%",
    requests: "1.82k/s",
    errorRate: "0.08%",
    cpu: "48%",
    memory: "62%",
    requestTrend: [20, 27, 23, 35, 30, 41, 34, 53, 47, 58, 48, 67, 58, 74, 68, 82, 75, 91, 80, 96],
    latencyTrend: [47, 44, 49, 41, 48, 38, 43, 33, 40, 36, 47, 39, 31, 36, 29, 34, 27, 33, 25, 31],
  }],
  ["neuro_rag", {
    path: "FastAPI → Memory service → Replay",
    latency: 86,
    uptime: "99.98%",
    requests: "840/s",
    errorRate: "0.03%",
    cpu: "37%",
    memory: "71%",
    requestTrend: [28, 22, 31, 36, 30, 43, 39, 46, 41, 58, 50, 64, 57, 69, 63, 77, 71, 83, 76, 88],
    latencyTrend: [42, 36, 38, 32, 35, 30, 34, 27, 31, 26, 30, 24, 29, 23, 27, 22, 25, 20, 24, 18],
  }],
  ["ai-pratice", {
    path: "Queue → Sandbox → Grader",
    latency: 178,
    uptime: "99.90%",
    requests: "326/s",
    errorRate: "0.12%",
    cpu: "56%",
    memory: "53%",
    requestTrend: [15, 22, 18, 29, 25, 33, 28, 38, 34, 42, 38, 48, 44, 55, 49, 62, 58, 71, 64, 77],
    latencyTrend: [51, 46, 55, 43, 48, 39, 45, 35, 42, 33, 41, 36, 47, 39, 50, 42, 46, 36, 43, 34],
  }],
]);

const defaultTemplate: DashboardTemplate = {
  path: "Gateway → Service → Storage",
  latency: 92,
  uptime: "99.95%",
  requests: "512/s",
  errorRate: "0.05%",
  cpu: "41%",
  memory: "58%",
  requestTrend: [22, 26, 24, 32, 28, 36, 33, 42, 38, 46, 42, 51, 47, 58, 52, 64, 58, 70, 65, 78],
  latencyTrend: [43, 39, 46, 38, 42, 33, 40, 35, 44, 37, 41, 32, 38, 29, 35, 31, 39, 33, 37, 28],
};

const ranges = ["Last 15 minutes", "Last 1 hour", "Last 6 hours", "Last 24 hours", "Last 7 days"];
const alertRules = [
  { name: "High 5xx error rate", condition: "Error rate > 2% for 5m", severity: "Critical" },
  { name: "Latency SLO burn", condition: "p95 latency > 500ms for 10m", severity: "Warning" },
  { name: "Worker queue depth", condition: "Pending jobs > 1,000 for 5m", severity: "Warning" },
];

function linePoints(values: number[]) {
  return values.map((value, index) => `${(index / (values.length - 1)) * 700},${132 - value * 1.15}`).join(" ");
}

function TrendPanel({ title, values, color, suffix }: { title: string; values: number[]; color: string; suffix: string }) {
  return (
    <section className="min-w-0 rounded-lg border border-[#2b2d35] bg-[#181a20] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e7e9ed]">{title}</h3>
          <p className="mt-1 text-[11px] text-[#8d929d]">Template time series · {suffix}</p>
        </div>
        <button type="button" title="Panel options" aria-label={`${title} panel options`} className="rounded px-2 py-1 text-[#9ca3af] hover:bg-white/5">•••</button>
      </div>
      <div className="mt-4 h-36 overflow-hidden rounded-md bg-[#111217] p-2">
        <svg viewBox="0 0 700 150" preserveAspectRatio="none" className="h-full w-full" role="img" aria-label={`${title} sample chart`}>
          {[30, 65, 100, 135].map((y) => <line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#292b32" strokeDasharray="4 6" />)}
          <polyline points={linePoints(values)} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-[#727784]"><span>older</span><span>now</span></div>
    </section>
  );
}

function GrafanaDashboard({
  repository,
  template,
  check,
  onClose,
}: {
  repository: string;
  template: DashboardTemplate;
  check: ProjectHealth["checks"][string] | null;
  onClose: () => void;
}) {
  const [portalHost, setPortalHost] = useState<HTMLElement | null>(null);
  const [view, setView] = useState<"overview" | "explore" | "alerting">("overview");
  const [range, setRange] = useState(ranges[2]);
  const [query, setQuery] = useState("sum(rate(http_server_requests_total[5m]))");
  const [queryRan, setQueryRan] = useState(false);
  const [pausedRules, setPausedRules] = useState<string[]>([]);
  const [alertSearch, setAlertSearch] = useState("");
  const [refreshedAt, setRefreshedAt] = useState(() => new Date());

  useEffect(() => {
    setPortalHost(document.body);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const shownAlerts = alertRules.filter((rule) => `${rule.name} ${rule.condition} ${rule.severity}`.toLowerCase().includes(alertSearch.toLowerCase()));
  const navItems = [
    { id: "overview" as const, label: "Dashboards", icon: LayoutDashboard },
    { id: "explore" as const, label: "Explore", icon: Search },
    { id: "alerting" as const, label: "Alerting", icon: Bell },
  ];

  if (!portalHost) return null;

  return createPortal((
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="grafana-title" className="flex h-[min(940px,96dvh)] w-full max-w-[1440px] flex-col overflow-hidden rounded-xl border border-[#30323a] bg-[#111217] text-[#e7e9ed] shadow-2xl">
        <header className="flex min-h-14 items-center justify-between border-b border-[#2b2d35] bg-[#181a20] px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-[#f46800] text-lg font-black text-white">◉</span>
            <div className="min-w-0">
              <p id="grafana-title" className="truncate text-sm font-semibold">Grafana <span className="font-normal text-[#8d929d]">/ {repository} / System overview</span></p>
              <p className="mt-0.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8d929d]">Template dashboard · sample metrics</p>
            </div>
          </div>
          <button type="button" autoFocus aria-label="Close dashboard" onClick={onClose} className="rounded-md p-2 text-[#aeb2ba] hover:bg-white/10 hover:text-white"><X size={17} /></button>
        </header>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-52 shrink-0 flex-col border-r border-[#2b2d35] bg-[#181a20] p-3 sm:flex">
            <p className="px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#727784]">Observe</p>
            <nav aria-label="Grafana dashboard navigation" className="space-y-1">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" aria-current={view === id ? "page" : undefined} onClick={() => setView(id)} className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-xs transition ${view === id ? "bg-[#24262e] text-white" : "text-[#aeb2ba] hover:bg-white/5 hover:text-white"}`}>
                  <Icon size={15} className={view === id ? "text-[#f46800]" : ""} />{label}
                </button>
              ))}
            </nav>
            <div className="mt-auto rounded-md border border-[#30323a] bg-[#111217] p-3 text-[11px]">
              <p className="font-semibold text-[#d8dbe0]">Data source</p>
              <p className="mt-2 flex items-center gap-2 text-[#aeb2ba]"><span className="h-2 w-2 rounded-full bg-[#73bf69]" /> Prometheus · template</p>
            </div>
          </aside>

          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#2b2d35] bg-[#111217]/95 px-4 py-3 backdrop-blur sm:px-6">
              <nav aria-label="Grafana dashboard views" className="flex gap-1 sm:hidden">
                {navItems.map(({ id, label }) => <button key={id} type="button" aria-current={view === id ? "page" : undefined} onClick={() => setView(id)} className={`rounded-md px-2.5 py-2 text-[11px] ${view === id ? "bg-[#24262e] text-white" : "text-[#aeb2ba]"}`}>{label}</button>)}
              </nav>
              <div className="hidden min-w-0 items-center gap-2 text-xs text-[#8d929d] sm:flex"><span>Dashboards</span><span>/</span><span className="truncate text-[#e7e9ed]">{repository} · System overview</span></div>
              <div className="ml-auto flex items-center gap-2">
                <label className="relative">
                  <span className="sr-only">Time range</span>
                  <select value={range} onChange={(event) => setRange(event.target.value)} className="max-w-36 appearance-none rounded-md border border-[#34363f] bg-[#181a20] py-2 pl-2.5 pr-7 text-[11px] text-[#d8dbe0] sm:max-w-none sm:pl-3">
                    {ranges.map((option) => <option key={option}>{option}</option>)}
                  </select>
                  <ChevronDown size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#8d929d]" />
                </label>
                <button type="button" onClick={() => setRefreshedAt(new Date())} className="inline-flex items-center gap-1.5 rounded-md border border-[#34363f] bg-[#181a20] px-2.5 py-2 text-[11px] text-[#d8dbe0] hover:bg-[#24262e]" title="Refresh template panels"><RefreshCw size={12} /> <span className="hidden sm:inline">Refresh</span></button>
              </div>
            </div>

            <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
              {view === "overview" && <>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d929d]">Project dashboard</p><h2 className="mt-1 text-xl font-semibold">System overview</h2><p className="mt-1 text-xs text-[#8d929d]">{range} · Updated {refreshedAt.toLocaleTimeString()}</p></div>
                  <span className="rounded-full border border-[#734522] bg-[#462b19] px-2.5 py-1 font-mono text-[10px] text-[#ffb357]">TEMPLATE DATA</span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Request rate", value: template.requests, note: "requests / second", color: "#5794f2" },
                    { label: "Error rate", value: template.errorRate, note: "5xx responses", color: "#f2495c" },
                    { label: check ? "Endpoint probe" : "P95 latency", value: `${check?.latencyMs ?? template.latency} ms`, note: check ? "latest health check" : "sample milliseconds", color: "#ff9830" },
                    { label: "30 day uptime", value: template.uptime, note: "availability SLO", color: "#73bf69" },
                  ].map((metric) => <article key={metric.label} className="rounded-lg border border-[#2b2d35] bg-[#181a20] p-4">
                    <p className="text-[11px] text-[#aeb2ba]">{metric.label}</p><p className="mt-2 text-2xl font-semibold tracking-tight" style={{ color: metric.color }}>{metric.value}</p><p className="mt-1 font-mono text-[10px] text-[#727784]">{metric.note}</p>
                  </article>)}
                </div>

                <div className="grid gap-4 xl:grid-cols-2">
                  <TrendPanel title="Request throughput" values={template.requestTrend} color="#5794f2" suffix="req/s" />
                  <TrendPanel title="Request latency" values={template.latencyTrend} color="#ff9830" suffix="ms" />
                </div>

                <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                  <section className="rounded-lg border border-[#2b2d35] bg-[#181a20] p-4">
                    <div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-semibold">Service topology</h3><p className="mt-1 text-[11px] text-[#8d929d]">Template architecture path</p></div><Network size={16} className="text-[#8d929d]" /></div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {template.path.split(" → ").map((node, index, nodes) => <div key={node} className="flex items-center gap-2"><span className="rounded-md border border-[#34363f] bg-[#111217] px-3 py-2 text-xs text-[#d8dbe0]">{node}</span>{index < nodes.length - 1 && <span className="text-[#f46800]">→</span>}</div>)}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#2b2d35] pt-4 text-xs sm:grid-cols-3">
                      <div><p className="text-[#8d929d]">CPU usage</p><p className="mt-1 font-mono text-sm">{template.cpu}</p></div>
                      <div><p className="text-[#8d929d]">Memory usage</p><p className="mt-1 font-mono text-sm">{template.memory}</p></div>
                      <div><p className="text-[#8d929d]">Probe status</p><p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm">{check?.status === "healthy" ? <CircleCheck size={13} className="text-[#73bf69]" /> : check ? <CircleAlert size={13} className="text-[#ff9830]" /> : <span className="h-2 w-2 rounded-full bg-[#8d929d]" />}{check?.status ?? "sample"}</p></div>
                    </div>
                  </section>

                  <section className="rounded-lg border border-[#2b2d35] bg-[#181a20] p-4">
                    <div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-semibold">Alert rules</h3><p className="mt-1 text-[11px] text-[#8d929d]">3 template rules · no alerts firing</p></div><Bell size={16} className="text-[#8d929d]" /></div>
                    <div className="mt-4 space-y-2">
                      {alertRules.map((rule) => <div key={rule.name} className="flex items-center justify-between gap-3 rounded-md border border-[#2b2d35] bg-[#111217] px-3 py-2.5"><div className="min-w-0"><p className="truncate text-xs font-medium">{rule.name}</p><p className="mt-1 truncate text-[10px] text-[#8d929d]">{rule.condition}</p></div><span className={`shrink-0 rounded px-2 py-1 text-[9px] font-semibold ${rule.severity === "Critical" ? "bg-[#4a2429] text-[#ff7383]" : "bg-[#4b351c] text-[#ffb357]"}`}>{rule.severity}</span></div>)}
                    </div>
                  </section>
                </div>
              </>}

              {view === "explore" && <section className="space-y-4">
                <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d929d]">Metrics browser</p><h2 className="mt-1 text-xl font-semibold">Explore</h2><p className="mt-1 text-xs text-[#8d929d]">Run a sample Prometheus query against this dashboard template.</p></div>
                <div className="rounded-lg border border-[#2b2d35] bg-[#181a20] p-4">
                  <label htmlFor="grafana-query" className="mb-2 block text-xs font-medium">Query</label>
                  <textarea id="grafana-query" value={query} onChange={(event) => { setQuery(event.target.value); setQueryRan(false); }} rows={3} spellCheck={false} className="w-full resize-y rounded-md border border-[#34363f] bg-[#111217] p-3 font-mono text-xs text-[#d8dbe0] outline-none focus:border-[#5794f2]" />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><button type="button" disabled={!query.trim()} onClick={() => setQueryRan(true)} className="rounded-md bg-[#5794f2] px-3.5 py-2 text-xs font-semibold text-[#111217] disabled:opacity-50">Run query</button><span role="status" className="text-[11px] text-[#8d929d]">{queryRan ? "Template query rendered just now" : "Prometheus · template datasource"}</span></div>
                </div>
                {queryRan && <TrendPanel title="Query result" values={template.requestTrend} color="#5794f2" suffix="sample series" />}
              </section>}

              {view === "alerting" && <section className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d929d]">Rules and notifications</p><h2 className="mt-1 text-xl font-semibold">Alerting</h2><p className="mt-1 text-xs text-[#8d929d]">Template rules · use the controls to pause or resume a rule.</p></div><label className="relative"><span className="sr-only">Filter alert rules</span><Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8d929d]" /><input value={alertSearch} onChange={(event) => setAlertSearch(event.target.value)} placeholder="Filter rules" className="w-48 rounded-md border border-[#34363f] bg-[#181a20] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#5794f2]" /></label></div>
                <div className="overflow-hidden rounded-lg border border-[#2b2d35] bg-[#181a20]">
                  <div className="grid grid-cols-[minmax(0,1fr)_90px_90px] gap-3 border-b border-[#2b2d35] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#8d929d]"><span>Rule</span><span>Severity</span><span>State</span></div>
                  {shownAlerts.map((rule) => {
                    const paused = pausedRules.includes(rule.name);
                    return <div key={rule.name} className="grid grid-cols-[minmax(0,1fr)_90px_90px] items-center gap-3 border-b border-[#2b2d35] px-4 py-3 last:border-0"><div className="min-w-0"><p className="truncate text-xs font-medium">{rule.name}</p><p className="mt-1 truncate text-[10px] text-[#8d929d]">{rule.condition}</p></div><span className={`text-[10px] ${rule.severity === "Critical" ? "text-[#ff7383]" : "text-[#ffb357]"}`}>{rule.severity}</span><button type="button" aria-pressed={!paused} onClick={() => setPausedRules((current) => paused ? current.filter((name) => name !== rule.name) : [...current, rule.name])} className={`rounded-md border px-2 py-1.5 text-[10px] ${paused ? "border-[#34363f] text-[#8d929d]" : "border-[#31543b] text-[#73bf69]"}`}>{paused ? "Paused" : "Normal"}</button></div>;
                  })}
                  {!shownAlerts.length && <p className="p-5 text-xs text-[#8d929d]">No rules match that filter.</p>}
                </div>
              </section>}

              <p className="border-t border-[#2b2d35] pt-3 text-[10px] leading-5 text-[#727784]">This is a Grafana-style template. Charts and infrastructure metrics are sample data; only the configured HTTP health probe can be live.</p>
            </div>
          </main>
        </div>
      </section>
    </div>
  ), portalHost);
}

export default function ProjectInfrastructure({
  repository,
  health,
  compact = false,
}: {
  repository: string;
  health: HealthState;
  compact?: boolean;
}) {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const key = repository.toLowerCase();
  const check = typeof health === "object" && Object.hasOwn(health.checks, key) ? health.checks[key] : null;
  const sample = templates.get(key) ?? defaultTemplate;
  const badge = check ? check.status === "healthy" ? "Live · Healthy" : check.status === "failed" ? "Live · Failed" : check.status === "invalid" ? "Unavailable" : "Live · Unreachable" : health === "loading" ? "Checking…" : health === "unavailable" ? "Template data" : "Template data";
  const statusIcon = check?.status === "healthy" ? <CircleCheck size={13} className="text-emerald-600" aria-hidden /> : check ? <CircleAlert size={13} className="text-orange-600" aria-hidden /> : null;

  const heading = (
    <>
      <Activity size={15} aria-hidden />
      <span className="flex-1 font-semibold">System information<span className="sr-only"> for {repository}</span></span>
      <span className="inline-flex items-center gap-1 font-mono text-[11px]">{statusIcon}{badge}</span>
    </>
  );

  const body = (
    <>
      <div className="mt-3 flex items-center gap-2 text-xs"><Network size={14} className="shrink-0" aria-hidden />{sample.path}</div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-[var(--border)] pt-2.5 text-xs">
        <span>Template P95 <strong className="font-mono">{sample.latency} ms</strong></span>
        <span>Sample uptime <strong className="font-mono">{sample.uptime}</strong></span>
      </div>
      {check && check.status !== "invalid" && <p className="mt-2 font-mono text-[10px] text-[var(--muted)]">Live probe · {check.httpStatus ? `HTTP ${check.httpStatus} · ${check.latencyMs} ms` : "No response"}</p>}
      <button type="button" onClick={() => setDashboardOpen(true)} className="mt-3 inline-flex items-center gap-2 rounded-md border border-[#f46800]/40 bg-[#f46800]/10 px-3 py-2 text-xs font-semibold text-[#d85e00] transition hover:border-[#f46800] hover:bg-[#f46800]/15">
        <LayoutDashboard size={14} /> Open Grafana dashboard
      </button>
    </>
  );

  return <>
    {compact ? (
      <details className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--ink)]">
        <summary className="flex cursor-pointer list-none items-center gap-2">{heading}<ChevronDown size={15} className="transition-transform group-open:rotate-180" aria-hidden /></summary>
        <div className="pt-1">{body}</div>
      </details>
    ) : (
      <div className="min-h-[145px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--ink)]"><div className="flex items-center gap-2">{heading}</div>{body}</div>
    )}
    {dashboardOpen && <GrafanaDashboard repository={repository} template={sample} check={check} onClose={() => setDashboardOpen(false)} />}
  </>;
}
