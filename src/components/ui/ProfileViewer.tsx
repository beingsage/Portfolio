"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type WheelEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, LoaderCircle, RotateCw, X } from "lucide-react";
import Image from "next/image";
import type { ProfileViewerRequest } from "@/lib/profile-viewer";

type BrowserStatus = "starting" | "ready" | "error";
type BrowserAction =
  | { type: "click"; x: number; y: number }
  | { type: "scroll"; deltaX: number; deltaY: number }
  | { type: "key"; key: string }
  | { type: "type"; text: string }
  | { type: "back" | "forward" | "reload" }
  | { type: "navigate"; url: string };

const viewport = { width: 1280, height: 800 };

function safeUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function displayError(error: unknown) {
  return error instanceof Error ? error.message : "Could not start the local browser.";
}

export default function ProfileViewer() {
  const [request, setRequest] = useState<ProfileViewerRequest | null>(null);
  const [status, setStatus] = useState<BrowserStatus>("starting");
  const [error, setError] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [address, setAddress] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [busy, setBusy] = useState(false);
  const sessionRef = useRef("");
  const pendingActionsRef = useRef(0);
  const actionQueueRef = useRef<Promise<void>>(Promise.resolve());
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = (event: Event) => {
      const next = (event as CustomEvent<ProfileViewerRequest>).detail;
      setRequest(next);
      setStatus("starting");
      setError("");
      setImageUrl("");
      setAddress(safeUrl(next.url));
      setSessionId("");
      sessionRef.current = "";
    };
    const close = () => setRequest(null);
    window.addEventListener("portfolio:profile-open", show);
    window.addEventListener("portfolio:profile-close", close);
    return () => {
      window.removeEventListener("portfolio:profile-open", show);
      window.removeEventListener("portfolio:profile-close", close);
    };
  }, []);

  useEffect(() => {
    if (!request) return;
    const controller = new AbortController();
    let activeSession = "";
    let currentImage = "";
    let consecutiveCaptureFailures = 0;

    const wait = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));
    const captureLoop = async (id: string) => {
      while (!controller.signal.aborted) {
        try {
          const response = await fetch(`/api/profile-browser/${id}`, {
            cache: "no-store",
            signal: controller.signal,
          });
          if (!response.ok) {
            if (response.status === 503 && consecutiveCaptureFailures < 5) {
              consecutiveCaptureFailures += 1;
              await wait(500);
              continue;
            }
            throw new Error(`Browser screenshot failed (${response.status}).`);
          }
          consecutiveCaptureFailures = 0;
          const nextImage = URL.createObjectURL(await response.blob());
          const encodedUrl = response.headers.get("X-Profile-Url");
          if (encodedUrl) {
            try {
              setAddress(decodeURIComponent(encodedUrl));
            } catch {
              setAddress("");
            }
          }
          const previousImage = currentImage;
          currentImage = nextImage;
          setImageUrl(nextImage);
          if (previousImage) URL.revokeObjectURL(previousImage);
          setStatus("ready");
        } catch (captureError) {
          if (controller.signal.aborted) return;
          setError(displayError(captureError));
          setStatus("error");
          return;
        }
        await wait(450);
      }
    };

    const start = async () => {
      try {
        const response = await fetch("/api/profile-browser", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ platform: request.platform, url: request.url }),
          signal: controller.signal,
        });
        const result = await response.json() as { id?: string; url?: string; error?: string };
        if (!response.ok || !result.id) throw new Error(result.error || "Could not start the local browser.");
        activeSession = result.id;
        sessionRef.current = result.id;
        setSessionId(result.id);
        if (result.url) setAddress(result.url);
        await captureLoop(result.id);
      } catch (startError) {
        if (controller.signal.aborted) return;
        setError(displayError(startError));
        setStatus("error");
      }
    };

    void start();
    return () => {
      controller.abort();
      if (currentImage) URL.revokeObjectURL(currentImage);
      if (activeSession) {
        void fetch(`/api/profile-browser/${activeSession}`, { method: "DELETE", keepalive: true }).catch(() => {});
      }
    };
  }, [request]);

  useEffect(() => {
    if (!request) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setRequest(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [request]);

  const sendAction = useCallback((action: BrowserAction) => {
    const id = sessionRef.current;
    if (!id) return;
    pendingActionsRef.current += 1;
    setBusy(true);
    const queuedAction = actionQueueRef.current.then(async () => {
      const response = await fetch(`/api/profile-browser/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action),
      });
      const result = await response.json() as { url?: string; error?: string };
      if (!response.ok) throw new Error(result.error || "Browser action failed.");
      if (result.url) setAddress(result.url);
      setError("");
    }).catch((actionError: unknown) => {
      setError(displayError(actionError));
    }).finally(() => {
      pendingActionsRef.current -= 1;
      if (pendingActionsRef.current === 0) setBusy(false);
    });
    actionQueueRef.current = queuedAction;
    return queuedAction;
  }, []);

  const navigate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = safeUrl(address);
    if (!url) {
      setError("Enter an HTTPS address on one of the supported profile sites.");
      return;
    }
    void sendAction({ type: "navigate", url });
  };

  const clickPage = (event: React.MouseEvent<HTMLImageElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    screenRef.current?.focus();
    void sendAction({
      type: "click",
      x: (event.clientX - bounds.left) * viewport.width / bounds.width,
      y: (event.clientY - bounds.top) * viewport.height / bounds.height,
    });
  };

  const scrollPage = (event: WheelEvent<HTMLDivElement>) => {
    if (!sessionRef.current) return;
    event.preventDefault();
    void sendAction({ type: "scroll", deltaX: event.deltaX, deltaY: event.deltaY });
  };

  const typePageKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key === "Escape") return;
    event.preventDefault();
    if (event.key.length === 1) {
      void sendAction({ type: "type", text: event.key });
    } else {
      void sendAction({ type: "key", key: event.key });
    }
  };

  const pastePageText = (event: React.ClipboardEvent<HTMLDivElement>) => {
    const text = event.clipboardData.getData("text").slice(0, 500);
    if (!text) return;
    event.preventDefault();
    void sendAction({ type: "type", text });
  };

  const openOfficial = () => {
    const url = safeUrl(address || request?.url || "");
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!request) return null;
  const safeProfile = safeUrl(request.url || address);

  return (
    <AnimatePresence>
      {request && (
        <motion.div
          className="fixed inset-0 z-[220] flex flex-col bg-[#111713] text-white"
          role="dialog"
          aria-modal="true"
          aria-label={`${request.platform} profile browser`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <header className="flex shrink-0 items-center gap-2 border-b border-white/10 bg-[#16191b] px-3 py-2.5 sm:px-5">
            <button type="button" disabled={!sessionId || busy} onClick={() => void sendAction({ type: "back" })} aria-label="Browser back" title="Back" className="grid size-9 shrink-0 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"><ArrowLeft size={17} /></button>
            <button type="button" disabled={!sessionId || busy} onClick={() => void sendAction({ type: "forward" })} aria-label="Browser forward" title="Forward" className="grid size-9 shrink-0 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"><ArrowRight size={17} /></button>
            <button type="button" disabled={!sessionId || busy} onClick={() => void sendAction({ type: "reload" })} aria-label="Reload profile page" title="Reload" className="grid size-9 shrink-0 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"><RotateCw size={15} className={busy ? "animate-spin" : ""} /></button>
            <form onSubmit={navigate} className="flex min-w-0 flex-1 items-center">
              <label htmlFor="profile-browser-address" className="sr-only">Headless browser address</label>
              <input
                id="profile-browser-address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="h-9 min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.07] px-4 text-xs text-white/80 outline-none placeholder:text-white/35 focus:border-white/25"
                aria-label="Headless browser address"
                spellCheck={false}
              />
            </form>
            <button type="button" onClick={openOfficial} disabled={!safeProfile} aria-label={`Open ${request.platform} in a regular browser tab`} title="Open in a regular browser tab" className="grid size-9 shrink-0 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"><ExternalLink size={16} /></button>
            <button type="button" onClick={() => setRequest(null)} aria-label="Close profile browser" className="grid size-9 shrink-0 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"><X size={19} /></button>
          </header>

          <div
            ref={screenRef}
            className="relative min-h-0 flex-1 overflow-auto bg-[#202326] outline-none"
            tabIndex={0}
            aria-label="Interactive headless browser screen. Click the page, then use your keyboard to interact."
            onWheel={scrollPage}
            onKeyDown={typePageKey}
            onPaste={pastePageText}
          >
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={`Live headless Chromium rendering of the ${request.platform} profile page`}
                width={viewport.width}
                height={viewport.height}
                unoptimized
                draggable={false}
                onClick={clickPage}
                className="mx-auto block h-auto w-full max-w-[1280px] select-none"
              />
            ) : (
              <div className="grid h-full min-h-[40vh] place-items-center px-6 text-center">
                <div className="max-w-md">
                  {status === "error" ? (
                    <>
                      <h2 className="text-lg font-semibold">Headless browser could not open this profile</h2>
                      <p role="alert" className="mt-2 text-sm leading-6 text-white/65">{error}</p>
                      {safeProfile && <button type="button" onClick={openOfficial} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-medium hover:bg-white/10">Open in regular browser <ExternalLink size={14} /></button>}
                    </>
                  ) : (
                    <>
                      <LoaderCircle size={24} className="mx-auto animate-spin text-white/65" />
                      <p className="mt-4 text-sm text-white/65">Starting local Chromium and opening your {request.platform} profile…</p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
          {error && imageUrl && <p role="status" className="shrink-0 border-t border-amber-200/20 bg-amber-950/70 px-4 py-2 text-xs text-amber-100">{error}</p>}
          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-[#16191b] px-4 py-2 text-[10px] text-white/45 sm:px-5">
            <span>{request.platform} · local headless Chromium · click to interact, then type to use page controls</span>
            <span className="hidden sm:inline">Browser view {viewport.width} × {viewport.height}</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
