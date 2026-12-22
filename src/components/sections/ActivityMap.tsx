"use client";

import { Fragment, memo, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import {
  MAP_WEEKS, MAX_FOCUS_LENGTH, mapStart, shiftDay, todayInIndia, usedCapacity, type Activity,
} from "@/lib/activity";
import { observeNearViewport } from "@/lib/observeNearViewport";
import styles from "./ActivityMap.module.css";

type Log = { today: string; entries: Activity[]; offline?: boolean };
const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short" });
const fullDate = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", dateStyle: "medium" });
const weekdays = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
const keySteps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

// Editing the dial should not rebuild six months of buttons on every step.
const Heatmap = memo(function Heatmap({ log, end, selected, select }: {
  log: Log;
  end: string;
  selected: string;
  select: (date: string) => boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const byDate = new Map(log.entries.map((entry) => [entry.date, entry]));
  const start = mapStart(end);
  const dates = Array.from({ length: MAP_WEEKS * 7 }, (_, i) => shiftDay(start, i));

  useEffect(() => {
    const container = scroller.current;
    const tile = container?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!container || !tile) return;
    const right = tile.offsetLeft + tile.offsetWidth + 3;
    if (right > container.scrollLeft + container.clientWidth) container.scrollLeft = right - container.clientWidth;
    if (tile.offsetLeft < container.scrollLeft + 3) container.scrollLeft = tile.offsetLeft - 3;
  }, [selected]);

  return (
    <div className="min-w-0">
      <p className="flex flex-wrap justify-between gap-2 text-sm">
        <span>{fullDate.format(new Date(start))} – {fullDate.format(new Date(end))}</span>
        {!log.offline && (
          <span className={styles.muted}>
            {log.entries.length} {log.entries.length === 1 ? "day" : "days"} logged · {log.entries.reduce((sum, entry) => sum + entry.hours, 0)}h
          </span>
        )}
      </p>
      <div className={styles.heatmap}>
        <div className={styles.weekdays} aria-hidden="true">
          {weekdays.map((label, row) => label && <span key={row} style={{ gridRow: row + 2 }}>{label}</span>)}
        </div>
        <div ref={scroller} className={styles.scroller} data-lenis-prevent-touch>
          <div className={styles.grid} role="group" aria-label="Daily activity. Use arrow keys to move between days."
            style={{ gridTemplateColumns: `repeat(${MAP_WEEKS}, minmax(var(--size), 1fr))` }}>
            {dates.map((date, i) => {
              if (date > end) return null;
              const entry = byDate.get(date);
              const label = fullDate.format(new Date(date)) + (entry ? ` · ${entry.focus} · ${entry.hours}h of ${entry.capacity}h` : "");
              const level = entry ? 1 + Math.ceil(usedCapacity(entry) / 25) : 0;
              const row = i % 7;
              const column = Math.floor(i / 7) + 1;
              const day = Number(date.slice(-2));
              const showMonth = row === 0 && (day <= 7 || (column === 1 && day <= 21));
              return (
                <Fragment key={date}>
                  {showMonth && <span style={{ gridColumn: column, gridRow: 1 }} aria-hidden="true">{month.format(new Date(date))}</span>}
                  <button
                    type="button"
                    data-level={level}
                    data-date={date}
                    aria-label={label}
                    title={label}
                    tabIndex={date === selected ? 0 : -1}
                    aria-pressed={date === selected}
                    aria-current={date === log.today ? "date" : undefined}
                    style={{ gridColumn: column, gridRow: row + 2 }}
                    onClick={() => select(date)}
                    onKeyDown={(event) => {
                      const step = keySteps[event.key];
                      if (!step) return;
                      event.preventDefault();
                      const next = shiftDay(date, step);
                      if (next < start || next > end || !select(next)) return;
                      scroller.current?.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus();
                    }}
                  />
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
      <div className={styles.legend}>
        <i data-level="0" /> No entry
        <span className="ml-auto">0%</span>
        {[1, 2, 3, 4, 5].map((level) => <i key={level} data-level={level} />)}
        100% of plan
      </div>
    </div>
  );
});

function CapacityDial({ entry }: { entry?: Activity }) {
  const percent = entry && usedCapacity(entry);
  const remaining = entry && entry.capacity - entry.hours;
  return (
    <div className={styles.dial}>
      <svg viewBox="0 0 160 135" width="150" aria-hidden="true">
        <g fill="none" strokeWidth="8" strokeLinecap="round" transform="rotate(135 80 80)">
          <circle cx="80" cy="80" r="60" pathLength="100" stroke="var(--line)" strokeDasharray="75 100" />
          {!!percent && <circle cx="80" cy="80" r="60" pathLength="100" stroke="var(--accent)" strokeDasharray={`${percent * 0.75} 100`} />}
          {entry && <circle cx="140" cy="80" r="5" fill="var(--ink)" transform={`rotate(${(percent ?? 0) * 2.7} 80 80)`} />}
        </g>
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 9 - 135} 80 80)`} d={i % 5 ? "M80 9v3" : "M80 5v7"} stroke="currentColor" opacity={i % 5 ? 0.3 : 0.8} />
        ))}
      </svg>
      <span className="absolute top-14 text-2xl font-semibold tracking-tight">{percent == null ? "—" : `${percent}%`}</span>
      <span className="absolute top-[86px] text-xs">of plan</span>
      <span className="text-sm font-medium">
        {remaining == null ? "Daily capacity" : remaining < 0 ? `${-remaining}h over plan` : `${remaining}h left`}
      </span>
    </div>
  );
}

export default function ActivityMap({ owner = false }: { owner?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const [period, setPeriod] = useState({ end: "", preferLatest: true });
  const [log, setLog] = useState<Log | null>(null);
  const [selected, setSelected] = useState("");
  const [draft, setDraft] = useState<Activity>();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const query = period.end ? `?end=${period.end}` : "";
    const load = async () => {
      try {
        const response = await fetch(`/api/activity${query}`, { signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const data: Log = await response.json();
        if (signal.aborted) return;
        setLog(data);
        setSelected((!owner && period.preferLatest && data.entries[0]?.date) || period.end || data.today);
      } catch {
        if (signal.aborted) return;
        const today = todayInIndia();
        setLog({ today, entries: [], offline: true });
        setSelected(period.end || today);
      }
    };
    const stop = observeNearViewport(section.current, load);
    return () => { stop(); controller.abort(); };
  }, [owner, period]);

  const end = period.end || log?.today || "";
  const current = log?.entries.find((entry) => entry.date === selected);
  const editing = owner && !log?.offline;
  const entry = draft ?? current ?? (editing ? { date: selected, focus: "", hours: 0, capacity: 8 } : undefined);

  const hasDraft = Boolean(draft);
  const select = useCallback((date: string, reload = false) => {
    if (!reload && selected === date) return true;
    if (hasDraft && !window.confirm("Discard changes to this day?")) return false;
    setDraft(undefined);
    setMessage("");
    if (reload) {
      setLog(null);
      setPeriod({ end: date, preferLatest: !!date });
    } else {
      setSelected(date);
    }
    return true;
  }, [hasDraft, selected]);

  async function save(remove = false) {
    if (!log || !entry || saving || (remove && !window.confirm("Remove this day from the public map?"))) return;
    setSaving(true);
    setMessage("");
    try {
      const response = remove
        ? await fetch(`/api/activity?date=${selected}`, { method: "DELETE" })
        : await fetch("/api/activity", {
            method: "PUT", body: JSON.stringify(entry), headers: { "Content-Type": "application/json" },
          });
      if (!response.ok) {
        setMessage((await response.json()).error || "Could not save changes.");
        return;
      }
      const entries = log.entries.filter((day) => day.date !== selected);
      if (!remove) entries.push((await response.json()).entry);
      setLog({ ...log, entries });
      setDraft(undefined);
      setMessage(remove ? "Day removed." : "Day published.");
    } catch {
      setMessage("Could not save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="map" ref={section} aria-labelledby="map-heading" className={styles.section}>
      <fieldset disabled={saving} className={`w-full min-w-0 px-4 sm:px-8 lg:px-12 ${owner ? "py-8" : "py-16 sm:py-20"}`}>
        <div className={styles.header}>
          <div>
            <p className={`${styles.muted} font-mono text-xs uppercase tracking-[0.18em]`}>Daily activity · IST</p>
            <h2 id="map-heading" className="mt-2 font-editorial text-4xl sm:text-5xl">My map.</h2>
          </div>
          {log && (
            <div className="flex gap-1.5">
              <button type="button" aria-label={`Previous ${MAP_WEEKS} weeks`} disabled={mapStart(end) === "0001-01-01"} onClick={() => select(shiftDay(mapStart(end), -1), true)}><ChevronLeft size={16} /></button>
              <button type="button" onClick={() => end === todayInIndia() ? select(log.today) : select("", true)}>Today</button>
              <button type="button" aria-label={`Next ${MAP_WEEKS} weeks`} disabled={end >= log.today} onClick={() => {
                const next = shiftDay(end, MAP_WEEKS * 7);
                select(next >= log.today ? "" : next, true);
              }}><ChevronRight size={16} /></button>
            </div>
          )}
        </div>
        {!log ? <p role="status" className="min-h-72 py-8 text-sm">Loading the daily log…</p> : (
          <div className="mt-6 grid items-stretch gap-7 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
            <Heatmap log={log} end={end} selected={selected} select={select} />
            <div className={styles.details} aria-live="polite">
              <CapacityDial entry={entry} />
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {selected === log.today && "Today · "}{fullDate.format(new Date(selected))}
                </p>
                {entry ? (
                  <>
                    <p className={`${styles.muted} mt-1 text-xs`}>{entry.hours}h logged · {entry.capacity}h planned</p>
                    {entry.focus && <p className="mt-3 text-sm whitespace-pre-wrap">{entry.focus}</p>}
                  </>
                ) : log.offline ? (
                  <p className="mt-2 text-sm">
                    The daily log is unavailable.{" "}
                    <button type="button" onClick={() => select(period.end, true)} className="cursor-pointer underline">Try again</button>
                  </p>
                ) : (
                  <p className={`${styles.muted} mt-2 text-sm`}>{log.entries.length ? "No entry for this day." : "No entries for this period yet."}</p>
                )}
              </div>
            </div>
          </div>
        )}
        {log && editing && entry && (
          <form className={styles.editor} onSubmit={(event) => { event.preventDefault(); void save(); }}>
            <label>
              <span>Public focus for {fullDate.format(new Date(selected))}</span>
              <textarea rows={2} required maxLength={MAX_FOCUS_LENGTH} placeholder="What did you work on?" value={entry.focus}
                onChange={(event) => { setMessage(""); setDraft({ ...entry, focus: event.target.value }); }} />
            </label>
            <div className="grid gap-3">
              {(["hours", "capacity"] as const).map((field) => (
                <label key={field}>
                  <span>{field === "hours" ? "Hours logged" : "Planned capacity"}<b aria-hidden="true">{entry[field]}h</b></span>
                  <input type="range" min="0" max="24" step="0.25" value={entry[field]} aria-valuetext={`${entry[field]} hours`}
                    onChange={(event) => { setMessage(""); setDraft({ ...entry, [field]: event.target.valueAsNumber }); }} />
                </label>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={!entry.focus.trim()}>{saving ? "Saving…" : current ? "Update day" : "Publish day"}</button>
              {current && <button type="button" className="inline-flex cursor-pointer items-center gap-1.5" onClick={() => void save(true)}><Trash2 size={14} />Delete day</button>}
              <span role="status">{message}</span>
            </div>
          </form>
        )}
      </fieldset>
    </section>
  );
}
