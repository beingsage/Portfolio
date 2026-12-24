"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, LockKeyhole, LogOut } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import ActivityMap from "@/components/sections/ActivityMap";
import Bookmarks from "@/components/sections/Bookmarks";
import Visits from "./Visits";
import AnnouncementEditor from "./AnnouncementEditor";
import PortfolioContentEditor from "./PortfolioContentEditor";

const panels = ["Website content", "Bookmarks", "My map", "Visitors", "Announcement"];

export default function Studio({ authenticated, configured }: { authenticated: boolean; configured: boolean }) {
  const [active, setActive] = useState(panels[0]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#owner-key") {
      const frame = window.requestAnimationFrame(() => {
        const input = document.getElementById("owner-key");
        input?.focus({ preventScroll: true });
        input?.scrollIntoView({ block: "center" });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  async function session(key?: FormDataEntryValue | null) {
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/session", authenticated ? { method: "DELETE" } : {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key }),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      window.location.reload();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not reach the server.");
      setPending(false);
    }
  }

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <header className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
            <ArrowLeft size={16} /> Portfolio
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {authenticated && <button className="studio-button" disabled={pending} onClick={() => session()}>
              <LogOut size={15} /> Sign out
            </button>}
          </div>
        </div>
        {authenticated && <>
          <h1 className="mt-8 mb-5 text-3xl tracking-tight font-semibold">Owner studio</h1>
          <nav aria-label="Studio" className="flex flex-wrap gap-1 border-b border-line">
            {panels.map(panel => <button key={panel} aria-pressed={active === panel}
              className="border-b-2 border-transparent px-2 py-3 text-sm font-medium text-muted hover:text-ink aria-pressed:border-ink aria-pressed:text-ink sm:px-5"
              onClick={() => setActive(panel)}>{panel}</button>)}
          </nav>
          {error && <p role="alert" className="mt-4">{error}</p>}
        </>}
      </header>
      {authenticated ? <>
        {active === "Website content" && <PortfolioContentEditor />}
        {active === "Bookmarks" && <Bookmarks owner />}
        {active === "My map" && <ActivityMap owner />}
        {active === "Visitors" && <Visits />}
        {active === "Announcement" && <AnnouncementEditor />}
      </> :
        <div className="mx-auto max-w-md px-6 py-24">
          <LockKeyhole size={22} />
          <h1 className="mt-4 font-editorial text-5xl">Owner studio</h1>
          <p className="my-5 text-sm leading-6 text-muted">Sign in to manage bookmarks, log activity, publish announcements and review visits.</p>
          {configured ? <form className="studio-form" onSubmit={event => {
            event.preventDefault();
            session(new FormData(event.currentTarget).get("key"));
          }}>
            <label>Owner key<input id="owner-key" type="password" autoComplete="current-password" autoFocus required name="key" /></label>
            <button disabled={pending} className="studio-button">{pending ? "Signing in…" : "Sign in"}</button>
            <p role="alert">{error}</p>
          </form> : <p>Studio access has not been configured.</p>}
        </div>}
    </main>
  );
}
