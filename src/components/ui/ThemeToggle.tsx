"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Moon, Music2, Palette, Play, Sun, Volume2, VolumeX, X } from "lucide-react";

const palettes = [
  { id: "sage", label: "Sage", color: "#87977a" },
  { id: "ocean", label: "Ocean", color: "#4f91a7" },
  { id: "rose", label: "Rose", color: "#b66e75" },
  { id: "amber", label: "Amber", color: "#b17b43" },
] as const;

const soundtracks = [
  { id: "leaf", name: "Leaf light", notes: [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23] },
  { id: "tide", name: "Soft tide", notes: [220, 277.18, 329.63, 277.18, 196, 246.94, 293.66, 246.94] },
  { id: "dusk", name: "Dusk bells", notes: [246.94, 311.13, 369.99, 311.13, 207.65, 261.63, 311.13, 261.63] },
] as const;

type PaletteId = (typeof palettes)[number]["id"];
type SoundtrackId = (typeof soundtracks)[number]["id"];

function applyTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("portfolio-theme-v2", theme); } catch { /* Keep the current choice for this visit. */ }
}

function applyPalette(palette: PaletteId) {
  document.documentElement.dataset.palette = palette;
  try { localStorage.setItem("portfolio-palette-v2", palette); } catch { /* Keep the current choice for this visit. */ }
}

export default function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [palette, setPalette] = useState<PaletteId>("ocean");
  const [track, setTrack] = useState<SoundtrackId>("tide");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const interval = useRef<number | null>(null);
  const note = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMode(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    try {
      const saved = localStorage.getItem("portfolio-palette-v2") as PaletteId | null;
      if (saved && palettes.some((item) => item.id === saved)) {
        setPalette(saved);
        document.documentElement.dataset.palette = saved;
      }
    } catch { /* Leave the default palette in place. */ }
  }, []);

  const stopMusic = useCallback(() => {
    if (interval.current !== null) {
      window.clearInterval(interval.current);
      interval.current = null;
    }
    if (audio.current?.state === "running") void audio.current.suspend();
    setPlaying(false);
  }, []);

  const playMusic = useCallback(async () => {
    const context = audio.current ?? new AudioContext();
    audio.current = context;
    if (context.state !== "running") await context.resume();
    if (interval.current !== null) window.clearInterval(interval.current);
    const notes = soundtracks.find((item) => item.id === track)?.notes ?? soundtracks[0].notes;
    const playNote = () => {
      const baseFrequency = notes[note.current % notes.length];
      note.current += 1;
      const now = context.currentTime;
      [baseFrequency, baseFrequency * 1.5].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.setValueAtTime(frequency, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(index === 0 ? 0.024 : 0.008, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.04);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + 1.08);
      });
    };
    playNote();
    interval.current = window.setInterval(playNote, 1180);
    setPlaying(true);
  }, [track]);

  useEffect(() => {
    const showChooser = () => setOpen(true);
    const silenceForPreview = () => stopMusic();
    window.addEventListener("portfolio:theme-chooser", showChooser);
    window.addEventListener("portfolio:preview", silenceForPreview);
    return () => {
      window.removeEventListener("portfolio:theme-chooser", showChooser);
      window.removeEventListener("portfolio:preview", silenceForPreview);
      if (interval.current !== null) window.clearInterval(interval.current);
      if (audio.current && audio.current.state !== "closed") void audio.current.close();
    };
  }, [stopMusic]);

  useEffect(() => {
    // Try to start the requested default soundtrack. Browsers that block autoplay
    // retry on the first real interaction, which also satisfies Web Audio policies.
    const start = () => { void playMusic().catch(() => { /* Retry on the next user gesture. */ }); };
    start();
    document.addEventListener("pointerdown", start, { once: true });
    document.addEventListener("keydown", start, { once: true });
    return () => {
      document.removeEventListener("pointerdown", start);
      document.removeEventListener("keydown", start);
    };
  }, [playMusic]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const selectPalette = (next: PaletteId) => { setPalette(next); applyPalette(next); };
  return (
    <div ref={root} className="relative">
      <button type="button" aria-label="Open theme and music chooser" aria-haspopup="dialog" aria-expanded={open} title="Themes and music"
        className="theme-toggle inline-grid size-10 place-items-center rounded-full border border-line bg-paper/75 text-ink transition hover:bg-paper"
        onClick={() => setOpen(!open)}>
        <Palette size={17} aria-hidden="true" />
      </button>
      {open && (
        <section role="dialog" aria-label="Theme and music chooser" className="absolute right-0 top-[calc(100%+12px)] z-[140] w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-line bg-paper p-4 text-ink shadow-2xl sm:p-5">
          <header className="flex items-start justify-between gap-4">
            <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Make it yours</p><h2 className="mt-1 text-base font-semibold">Theme &amp; sound</h2></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close theme chooser" className="rounded-full p-1.5 text-muted transition hover:bg-surface-card"><X size={17} /></button>
          </header>

          <div className="mt-4 grid grid-cols-2 gap-2" aria-label="Color mode">
            <button type="button" aria-pressed={mode === "light"} onClick={() => { setMode("light"); applyTheme("light"); }} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${mode === "light" ? "border-accent bg-accent-soft" : "border-line hover:bg-surface-card"}`}><Sun size={15} /> Light</button>
            <button type="button" aria-pressed={mode === "dark"} onClick={() => { setMode("dark"); applyTheme("dark"); }} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${mode === "dark" ? "border-accent bg-accent-soft" : "border-line hover:bg-surface-card"}`}><Moon size={15} /> Dark</button>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Color palette</p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {palettes.map((item) => (
                <button key={item.id} type="button" aria-label={`${item.label} palette`} aria-pressed={palette === item.id} onClick={() => selectPalette(item.id)} className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition ${palette === item.id ? "border-accent bg-accent-soft" : "border-transparent hover:bg-surface-card"}`}>
                  <span className="grid size-7 place-items-center rounded-full" style={{ backgroundColor: item.color }}>{palette === item.id && <Check size={14} className="text-white" />}</span>
                  <span className="text-[10px] text-copy">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"><Music2 size={13} /> Original focus music</p>
            <div className="mt-2 flex items-center gap-2">
              <label className="sr-only" htmlFor="theme-song">Choose song</label>
              <select id="theme-song" value={track} onChange={(event) => { setTrack(event.target.value as SoundtrackId); if (playing) stopMusic(); }} className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-ink">
                {soundtracks.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <button type="button" onClick={() => { if (playing) stopMusic(); else void playMusic(); }} className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-ink px-3 py-2.5 text-sm font-semibold text-surface transition hover:opacity-85">
                {playing ? <><VolumeX size={15} /> Stop</> : <><Play size={14} fill="currentColor" /> Play</>}
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-muted"><Volume2 size={12} className="mr-1 inline" />Default song auto-starts when the browser allows it.</p>
          </div>
        </section>
      )}
    </div>
  );
}
