"use client";

import { useEffect, useState } from "react";
import { Monitor, Smartphone, Tablet, RefreshCw } from "lucide-react";
import type { VisitSummary } from "@/lib/visits";

const format = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

export default function Visits() {
  const [data, setData] = useState<VisitSummary>();
  const [error, setError] = useState("");
  const [query, setQuery] = useState({ page: 1 });
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/visits?page=${query.page}`, { signal: controller.signal, cache: "no-store" })
      .then(async res => {
        const result = await res.json();
        if (!res.ok) throw new Error(result.error);
        setError("");
        setData(result);
      }).catch(error => {
        if (!controller.signal.aborted) setError(error.message || "Unable to load visits.");
      });
    return () => controller.abort();
  }, [query]);

  return (
    <section className="studio-area">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-editorial text-5xl">Visitor report</h2>
        <button className="studio-button" onClick={() => setQuery({ page: 1 })}><RefreshCw size={15} /> Refresh</button>
      </div>
      <p className="mt-2 text-sm text-muted">Last 30 days · Times in India · Counts page views, including repeat visits.</p>
      {error ? <p role="alert">{error}</p> : !data ? <p className="mt-8">Loading visits…</p> :
        <>
          <div className="my-7 flex flex-wrap gap-3">
            {[{ _id: "All visits", count: data.total }, ...data.devices].map(item =>
              <div className="studio-stat" key={item._id}>
                <span className="capitalize text-sm">{item._id}</span>
                <strong className="text-2xl font-medium">{item.count}</strong>
              </div>)}
          </div>
          {!data.total && <p>Visits will appear here when someone opens your portfolio.</p>}
          {data.visits.map((visit, index) => {
            const Icon = visit.device === "mobile" ? Smartphone : visit.device === "tablet" ? Tablet : Monitor;
            return (
              <article key={visit.at + index} className="grid gap-3 border-t border-line py-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex gap-3">
                  <Icon size={20} className="shrink-0 mt-1" />
                  <div><strong className="capitalize">{visit.device}</strong>
                    <p className="text-muted">{format.format(new Date(visit.at))} IST</p>
                  </div>
                </div>
                <div>{[visit.model, visit.os].filter(Boolean).join(" · ") || "Unknown OS"}
                  <p className="text-muted">{visit.browser || "Unknown browser"} · {visit.theme}</p></div>
                <div>Screen ≈ {visit.screen || "Unknown"} {visit.touch && "· Touch"}
                  <p className="text-muted">Window ≈ {visit.viewport || "Unknown"}</p></div>
                <div className="break-words">{[visit.country, visit.language, visit.timezone].filter(Boolean).join(" · ") || "Unknown region"}
                  <p className="text-muted">{visit.source || "Direct / unknown source"}</p></div>
              </article>
            );
          })}
          {data.pages > 1 && <div className="mt-5 flex items-center gap-4">
            <button className="studio-button" disabled={data.page === 1} onClick={() => setQuery({page: data.page - 1})}>Newer</button>
            {data.page} / {data.pages}
            <button className="studio-button" disabled={data.page === data.pages} onClick={() => setQuery({page: data.page + 1})}>Older</button>
          </div>}
        </>}
    </section>
  );
}
