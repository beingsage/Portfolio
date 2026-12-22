"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Braces } from "lucide-react";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

type ActivityData = {
  username: string;
  year: number;
  ranking: number | null;
  accepted: { all: number; easy: number; medium: number; hard: number };
  submissions: { all: number; easy: number; medium: number; hard: number };
  activeDays: number;
  calendar: Record<string, number>;
  recentSubmissions: Array<{ title: string; titleSlug: string; timestamp: string }>;
};

const difficultyColors = {
  easy: "#2d8a65",
  medium: "#bc7a21",
  hard: "#bb534f",
};

function calendarView(data: ActivityData) {
  const dayLength = 24 * 60 * 60 * 1000;
  const today = new Date();
  const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const firstVisibleDay = todayUtc - 364 * dayLength;
  const firstWeekday = new Date(firstVisibleDay).getUTCDay();
  const gridStart = firstVisibleDay - firstWeekday * dayLength;
  const finalWeekday = new Date(todayUtc).getUTCDay();
  const gridEnd = todayUtc + (6 - finalWeekday) * dayLength;
  const dates: Array<{ date: string; count: number; label: string } | null> = [];

  for (let timestamp = gridStart; timestamp <= gridEnd; timestamp += dayLength) {
    if (timestamp < firstVisibleDay || timestamp > todayUtc) {
      dates.push(null);
      continue;
    }
    const date = new Date(timestamp).toISOString().slice(0, 10);
    const count = data.calendar[date] ?? 0;
    dates.push({ date, count, label: `${count} accepted submission${count === 1 ? "" : "s"} on ${date}` });
  }

  const weekCount = dates.length / 7;
  const monthLabels = Array.from({ length: weekCount }, () => "");
  dates.forEach((day, index) => {
    if (day?.date.slice(8) === "01") {
      monthLabels[Math.floor(index / 7)] = new Date(`${day.date}T00:00:00Z`).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
    }
  });

  return { dates, weekCount, monthLabels };
}

function contributionLevel(count: number) {
  if (count === 0) return "#e8edef";
  if (count === 1) return "#b8d8c9";
  if (count <= 3) return "#7cb69b";
  if (count <= 6) return "#419775";
  return "#216e56";
}

export default function LeetCodeActivity() {
  const { personal } = usePortfolioContent();
  const [data, setData] = useState<ActivityData | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/leetcode", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("LeetCode activity is unavailable");
        return response.json() as Promise<ActivityData>;
      })
      .then((activity) => {
        setData(activity);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setStatus("error");
      });

    return () => controller.abort();
  }, []);

  const chart = data ? calendarView(data) : null;

  return (
    <section aria-labelledby="leetcode-activity-title" className="bg-ice px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="w-full">
        <header className="flex flex-wrap items-end justify-between gap-5 border-b border-blue-ink/15 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-muted">Problem solving · {data?.year ?? new Date().getFullYear()}</p>
            <h2 id="leetcode-activity-title" className="mt-3 font-editorial text-4xl text-blue-ink sm:text-6xl">LeetCode activity.</h2>
          </div>
          <a href={personal.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-blue-ink/15 bg-paper px-4 py-2 text-sm text-blue-ink transition hover:border-[#83B9D0]">
            @{data?.username ?? "srisrisujal809070"} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </header>

        {status === "loading" && <p className="mt-8 py-8 font-mono text-sm text-blue-muted">Loading public LeetCode activity…</p>}
        {status === "error" && <p className="mt-8 py-8 text-sm text-blue-muted">LeetCode activity is temporarily unavailable. The profile remains available from the link above.</p>}

        {status === "ready" && data && chart && (
          <>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:p-5"><p className="font-editorial text-4xl text-blue-ink">{data.accepted.all}</p><p className="mt-1 text-xs uppercase tracking-wider text-blue-muted">Problems solved</p></div>
              <div className="rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:p-5"><p className="font-editorial text-4xl text-blue-ink">{data.submissions.all}</p><p className="mt-1 text-xs uppercase tracking-wider text-blue-muted">Accepted submissions</p></div>
              <div className="rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:p-5"><p className="font-editorial text-4xl text-blue-ink">{data.activeDays}</p><p className="mt-1 text-xs uppercase tracking-wider text-blue-muted">Active days this year</p></div>
              <div className="rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:p-5"><p className="font-editorial text-4xl text-blue-ink">{data.ranking?.toLocaleString() ?? "—"}</p><p className="mt-1 text-xs uppercase tracking-wider text-blue-muted">Global ranking</p></div>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:mt-6 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-blue-ink">Accepted submissions</h3>
                  <p className="mt-1 text-sm text-blue-muted">Daily activity over the last 12 months</p>
                </div>
                <span className="font-mono text-xs text-blue-muted">{Object.values(data.calendar).reduce((total, count) => total + count, 0)} accepted across the calendar</span>
              </div>
              <div className="mt-5 overflow-x-auto pb-2" aria-label="LeetCode accepted submissions by day">
                <div className="min-w-max">
                  <div className="mb-2 grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${chart.weekCount}, 11px)` }}>
                    {chart.monthLabels.map((label, index) => <span key={index} className="h-4 whitespace-nowrap font-mono text-[9px] text-blue-muted">{label}</span>)}
                  </div>
                  <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={{ gridTemplateColumns: `repeat(${chart.weekCount}, 11px)` }}>
                    {chart.dates.map((day, index) => day ? (
                      <span key={day.date} title={day.label} aria-label={day.label} className="h-[10px] w-[10px] rounded-[2px]" style={{ backgroundColor: contributionLevel(day.count) }} />
                    ) : <span key={`empty-${index}`} className="h-[10px] w-[10px]" aria-hidden="true" />)}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-blue-muted">
                {(["easy", "medium", "hard"] as const).map((difficulty) => (
                  <span key={difficulty} className="inline-flex items-center gap-2 capitalize">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: difficultyColors[difficulty] }} />
                    {difficulty} <strong className="font-mono text-blue-ink">{data.accepted[difficulty]}</strong>
                  </span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1.5">
                  Less <span className="h-2.5 w-2.5 rounded-[2px] bg-[#e8edef]" /> <span className="h-2.5 w-2.5 rounded-[2px] bg-[#b8d8c9]" /> <span className="h-2.5 w-2.5 rounded-[2px] bg-[#7cb69b]" /> <span className="h-2.5 w-2.5 rounded-[2px] bg-[#419775]" /> <span className="h-2.5 w-2.5 rounded-[2px] bg-[#216e56]" /> More
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-line bg-paper p-4 shadow-sm sm:mt-6 sm:p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-blue-muted">Recently accepted</h3>
              <div className="mt-2 divide-y divide-blue-ink/10">
                {data.recentSubmissions.map((submission) => (
                  <a key={`${submission.titleSlug}-${submission.timestamp}`} href={`https://leetcode.com/problems/${submission.titleSlug}/`} target="_blank" rel="noopener noreferrer" className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm text-blue-ink transition hover:text-blue-accent">
                    <span className="inline-flex items-center gap-2 font-medium"><Braces size={14} aria-hidden="true" />{submission.title}</span>
                    <span className="font-mono text-xs text-blue-muted">{new Date(Number(submission.timestamp) * 1000).toISOString().slice(0, 10)} ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
