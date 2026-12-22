"use client";

import { useEffect, useRef, useState } from "react";
import { referrerHost } from "@/lib/visits";

const preference = "portfolio-no-analytics";

function blocked() {
  return navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}

export default function VisitPreferences() {
  const [disabled, setDisabled] = useState(false);
  const [locked, setLocked] = useState(false);
  const sent = useRef(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (blocked()) {
          setLocked(true);
          setDisabled(true);
          return;
        }
        if (localStorage.getItem(preference)) {
          setDisabled(true);
          return;
        }
      } catch {
        setLocked(true);
        setDisabled(true);
        return;
      }
      if (sent.current) return;
      sent.current = true;
      void fetch("/api/visits", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: referrerHost(document.referrer) ? new URL(document.referrer).origin : "",
          language: navigator.language,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          screen: [screen.width, screen.height],
          viewport: [innerWidth, innerHeight],
          touch: navigator.maxTouchPoints > 0,
          theme: document.documentElement.dataset.theme,
        }),
      }).catch(() => {});
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <details className="max-w-lg text-sm">
      <summary className="cursor-pointer font-medium">Visitor privacy</summary>
      <p className="my-3 leading-6">
        I keep visit times, device and browser details, approximate display size, touch support, theme,
        language, time zone, country when available, and referring site for 30 days. I don’t save
        IP addresses or use tracking IDs in this report.
      </p>
      {locked ? <p>Analytics disabled by your browser settings.</p> :
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={!disabled} onChange={() => {
            try {
              if (disabled) localStorage.removeItem(preference);
              else localStorage.setItem(preference, "1");
              setDisabled(!disabled);
            } catch { setLocked(true); }
          }} />
          Allow analytics on future visits
        </label>}
    </details>
  );
}
