"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { MAP_WEEKS, mapStart, shiftDay, todayInIndia } from "@/lib/activity";
import type { ProfileActivityDay, ProfileActivitySourceStatus } from "@/lib/profile-activity";
import styles from "./ActivityMap.module.css";

type ActivityResponse = {
  today: string;
  refreshedAt: string;
  statuses: Record<"github" | "leetcode" | "hashnode" | "youtube", ProfileActivitySourceStatus>;
  days: ProfileActivityDay[];
};

const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short" });
const fullDate = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", dateStyle: "medium" });
const updatedDate = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
const weekdays = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
const keySteps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
const sourceLabels = {
  github: "GitHub contributions",
  leetcode: "LeetCode submissions",
  hashnode: "Hashnode posts",
  youtube: "YouTube uploads",
} as const;

function levelFor(count: number) {
  if (count === 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  if (count <= 12) return 4;
  return 5;
}

function statusLabel(status: ProfileActivitySourceStatus | "loading") {
  if (status === "loading") return "Loading";
  if (status === "ready") return "Live";
  return "Unavailable";
}

export default function ProfileActivityMap() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ActivityResponse | null>(null);
  const [endDate, setEndDate] = useState("");
  const [selected, setSelected] = useState(todayInIndia());
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/profile-activity", { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Activity could not be loaded.");
        const result = (await response.json()) as ActivityResponse;
        if (controller.signal.aborted) return;
        setData(result);
        setSelected((current) => current || result.today);
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void load();
    const interval = window.setInterval(() => void load(), 30 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, [refreshKey]);

  const end = endDate || data?.today || todayInIndia();
  const start = mapStart(end);
  const byDate = useMemo(() => new Map((data?.days ?? []).map((day) => [day.date, day])), [data]);
  const visibleDays = useMemo(() => {
    const days: string[] = [];
    for (let i = 0; i < MAP_WEEKS * 7; i += 1) {
      const date = shiftDay(start, i);
      if (date <= end) days.push(date);
    }
    return days;
  }, [end, start]);
  const activeDays = visibleDays.filter((date) => (byDate.get(date)?.total ?? 0) > 0).length;
  const totalActivity = visibleDays.reduce((sum, date) => sum + (byDate.get(date)?.total ?? 0), 0);
  const selectedDay = byDate.get(selected);

  function selectDate(date: string) {
    if (date >= start && date <= end) setSelected(date);
  }

  return (
    <section id="map" aria-labelledby="map-heading" className={styles.section}>
      <div className="w-full min-w-0 px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className={styles.header}>
          <div>
            <p className={`${styles.muted} font-mono text-xs uppercase tracking-[0.18em]`}>Combined profile activity · IST</p>
            <h2 id="map-heading" className="mt-2 font-editorial text-4xl sm:text-5xl">My activity map.</h2>
            <p className={`${styles.muted} mt-2 text-sm`}>Counts refresh automatically every 30 minutes.</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" aria-label="Refresh activity" title="Refresh activity" disabled={loading} onClick={() => setRefreshKey((key) => key + 1)}>
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            </button>
            <button type="button" aria-label={`Previous ${MAP_WEEKS} weeks`} disabled={start === "0001-01-01"} onClick={() => { setEndDate(shiftDay(start, -1)); setSelected(shiftDay(start, -1)); }}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" onClick={() => { setEndDate(data?.today ?? todayInIndia()); setSelected(data?.today ?? todayInIndia()); }}>Today</button>
            <button type="button" aria-label={`Next ${MAP_WEEKS} weeks`} disabled={end >= (data?.today ?? todayInIndia())} onClick={() => {
              const next = shiftDay(end, MAP_WEEKS * 7);
              const today = data?.today ?? todayInIndia();
              const target = next >= today ? today : next;
              setEndDate(target);
              setSelected(target);
            }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          {Object.entries(sourceLabels).map(([source, label]) => {
            const status = data?.statuses[source as keyof typeof sourceLabels] ?? (loading ? "loading" : "unavailable");
            return (
              <span key={source} className="inline-flex items-center gap-1.5" title={`${label}: ${statusLabel(status)}`}>
                <i aria-hidden="true" className={`h-2 w-2 rounded-full ${status === "ready" ? "bg-emerald-600" : status === "loading" ? "bg-slate-400" : "bg-amber-600"}`} />
                <span>{label}</span>
                <span className={styles.muted}>· {statusLabel(status)}</span>
              </span>
            );
          })}
        </div>

        {failed && <p role="status" className="mt-4 text-sm text-red-700">Could not load profile activity. Use refresh to try again.</p>}
        {data && (
          <p className={`${styles.muted} mt-3 text-xs`}>
            Updated {updatedDate.format(new Date(data.refreshedAt))} · {activeDays} active days · {totalActivity.toLocaleString()} total activities
          </p>
        )}

        <div className="mt-5 grid items-stretch gap-7 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="flex flex-wrap justify-between gap-2 text-sm">
              <span>{fullDate.format(new Date(start))} – {fullDate.format(new Date(end))}</span>
            </p>
            <div className={styles.heatmap}>
              <div className={styles.weekdays} aria-hidden="true">
                {weekdays.map((label, row) => label && <span key={row} style={{ gridRow: row + 2 }}>{label}</span>)}
              </div>
              <div className={styles.scroller} data-lenis-prevent-touch>
                <div ref={gridRef} className={styles.grid} role="group" aria-label="Daily activity from connected profiles. Use arrow keys to move between days."
                  style={{ gridTemplateColumns: `repeat(${MAP_WEEKS}, minmax(var(--size), 1fr))` }}>
                  {visibleDays.map((date, i) => {
                    const day = byDate.get(date);
                    const total = day?.total ?? 0;
                    const breakdown = day
                      ? Object.entries(sourceLabels).filter(([source]) => day[source as keyof typeof sourceLabels] > 0).map(([source, label]) => `${label}: ${day[source as keyof typeof sourceLabels]}`)
                      : [];
                    const label = `${fullDate.format(new Date(date))} · ${total} ${total === 1 ? "activity" : "activities"}${breakdown.length ? ` · ${breakdown.join(" · ")}` : ""}`;
                    const row = i % 7;
                    const column = Math.floor(i / 7) + 1;
                    const dateDay = Number(date.slice(-2));
                    const showMonth = row === 0 && (dateDay <= 7 || (column === 1 && dateDay <= 21));
                    return (
                      <Fragment key={date}>
                        {showMonth && <span style={{ gridColumn: column, gridRow: 1 }} aria-hidden="true">{month.format(new Date(date))}</span>}
                        <button
                          type="button"
                          data-level={levelFor(total)}
                          data-date={date}
                          aria-label={label}
                          title={label}
                          tabIndex={date === selected ? 0 : -1}
                          aria-pressed={date === selected}
                          aria-current={date === data?.today ? "date" : undefined}
                          style={{ gridColumn: column, gridRow: row + 2 }}
                          onClick={() => selectDate(date)}
                          onKeyDown={(event) => {
                            const step = keySteps[event.key];
                            if (!step) return;
                            event.preventDefault();
                            const next = shiftDay(date, step);
                            if (next < start || next > end) return;
                            selectDate(next);
                            gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus();
                          }}
                        />
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className={styles.legend}>
              <i data-level="0" /> No activity
              <span className="ml-auto">Less</span>
              {[1, 2, 3, 4, 5].map((level) => <i key={level} data-level={level} />)}
              More
            </div>
          </div>

          <aside className={styles.details} aria-live="polite">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{selected === data?.today && "Today · "}{fullDate.format(new Date(selected))}</p>
              <p className="mt-2 font-editorial text-5xl text-ink">{(selectedDay?.total ?? 0).toLocaleString()}</p>
              <p className={`${styles.muted} mt-1 text-sm`}>{selectedDay?.total ? "profile activities" : "No profile activity recorded"}</p>
              <div className="mt-5 space-y-2 text-left text-sm">
                {Object.entries(sourceLabels).map(([source, label]) => (
                  <div key={source} className="flex items-center justify-between gap-4">
                    <span>{label}</span>
                    <strong>{selectedDay?.[source as keyof typeof sourceLabels] ?? 0}</strong>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
