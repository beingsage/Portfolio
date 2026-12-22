"use client";

import { useEffect, useState } from "react";
import { workStatus, workHours } from "@/lib/schedule";
import { scrollToTarget } from "@/lib/motion";

export default function WorkStatus() {
  const [status, setStatus] = useState<ReturnType<typeof workStatus>>();
  useEffect(() => {
    const refresh = () => setStatus(workStatus(new Date()));
    const first = requestAnimationFrame(refresh);
    const interval = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <button type="button" onClick={() => scrollToTarget("map")} title="View my activity map"
      className="hero-badge flex flex-wrap items-center gap-x-2 gap-y-1 text-left text-xs font-medium text-ink">
      <span className="inline-flex items-center gap-2 rounded-full bg-paper/90 border border-line px-3 py-1.5 shadow-xs">
        <span className={`size-2 rounded-full ${status?.working ? "bg-emerald-500" : "bg-amber-500"}`} />
        {status ? (status.working ? "Working" : "Idle") + " · " + status.time : "Work hours"}
      </span>
      <span>{workHours}</span>
    </button>
  );
}
