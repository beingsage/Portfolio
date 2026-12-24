"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Terminal, X } from "lucide-react";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { openContact } from "@/lib/contact-modal";

type HistoryItem = { id: number; command: string; output: React.ReactNode };

const commands = ["help", "whoami", "projects", "skills", "contact", "studio --key", "clear", "exit"];

export default function PortfolioTerminal() {
  const { personal, projects, skills } = usePortfolioContent();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const executeCommand = (rawCommand: string) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    if (command === "exit") {
      setIsOpen(false);
      setInput("");
      return;
    }

    let output: React.ReactNode;
    switch (command) {
      case "help":
        output = <p>Commands: {commands.join(" · ")}</p>;
        break;
      case "whoami":
        output = <p>{personal.name} · {personal.role} · {personal.location}. Focused on agentic systems, agent memory, and reliable AI platforms.</p>;
        break;
      case "projects":
        output = (
          <div className="space-y-2">
            {projects.map((project) => (
              <div key={project.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                <span><strong>{project.title}</strong> · {project.period}</span>
                <span className="flex gap-3">
                  {project.live && <a className="text-lime-300" href={project.live} target="_blank" rel="noreferrer">Live <ArrowUpRight size={12} className="inline" /></a>}
                  {project.github && <a className="text-lime-300" href={project.github} target="_blank" rel="noreferrer">Code <ArrowUpRight size={12} className="inline" /></a>}
                </span>
              </div>
            ))}
          </div>
        );
        break;
      case "skills":
        output = <p>{skills.map((skill) => skill.name).join(" · ")}</p>;
        break;
      case "contact":
        output = <div className="space-y-1"><p>{personal.email}</p><button type="button" className="text-lime-300 underline" onClick={openContact}>Open the contact form</button></div>;
        break;
      case "studio --key":
        sessionStorage.setItem("portfolio-studio-terminal-entry", "true");
        window.location.assign("/studio#owner-key");
        return;
      default:
        output = <p className="text-rose-300">Unknown command. Type help to see available commands.</p>;
    }

    setHistory((items) => [...items, { id: Date.now(), command: rawCommand, output }]);
    setInput("");
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => { setIsOpen(true); setIsMinimized(false); }}
        whileHover={{ y: -3, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-[110] inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#242426] px-4 text-[#d9ff5c] shadow-xl transition hover:bg-[#17191b]"
        aria-label="Open portfolio terminal"
        aria-keyshortcuts="Control+K Meta+K"
        title="Open portfolio terminal · Ctrl+K"
      >
        <Terminal size={15} />
        <span className="font-mono text-xs text-white/75">Terminal</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className={`fixed z-[120] ${isMinimized ? "pointer-events-none inset-0" : isExpanded ? "inset-0 bg-black/55 backdrop-blur-sm" : "inset-0 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"}`}>
            {!isMinimized && <motion.button
              type="button"
              aria-label="Close terminal overlay"
              className="absolute inset-0 cursor-default border-0 bg-transparent"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />}
            <motion.section
              role="dialog"
              aria-modal={!isMinimized}
              aria-label="Sujal's portfolio terminal"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className={`pointer-events-auto relative flex flex-col overflow-hidden border border-white/15 bg-[#17191b] text-white shadow-2xl ${isMinimized ? "fixed bottom-20 right-5 w-full max-w-xs rounded-xl" : isExpanded ? "fixed inset-0 h-dvh w-screen max-w-none rounded-none border-0" : "w-full max-h-[82vh] max-w-2xl rounded-xl"}`}
            >
              <header className="flex items-center justify-between border-b border-white/10 bg-[#222527] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-white/70">
                  <button type="button" onClick={() => setIsOpen(false)} aria-label="Close terminal (red)" title="Close" className="h-3 w-3 rounded-full bg-[#f36b64] transition hover:ring-2 hover:ring-[#f36b64]/40" />
                  <button type="button" onClick={() => setIsExpanded((expanded) => !expanded)} aria-label={isExpanded ? "Exit full screen (yellow)" : "Full screen (yellow)"} title={isExpanded ? "Exit full screen" : "Full screen"} className="h-3 w-3 rounded-full bg-[#f3c35f] transition hover:ring-2 hover:ring-[#f3c35f]/40" />
                  <button type="button" onClick={() => setIsMinimized(true)} aria-label="Minimize terminal (green)" title="Minimize" className="h-3 w-3 rounded-full bg-[#68c883] transition hover:ring-2 hover:ring-[#68c883]/40" />
                  <span className="ml-2">sujal@portfolio:~</span>
                </div>
                <button type="button" onClick={() => setIsOpen(false)} aria-label="Close terminal" className="rounded p-1 text-white/60 hover:bg-white/10 hover:text-white"><X size={16} /></button>
              </header>
              {isMinimized ? <button type="button" onClick={() => setIsMinimized(false)} className="px-4 py-3 text-left text-xs text-white/70 hover:text-lime-300">Terminal minimized · restore</button> : <>
              <div className="min-h-48 flex-1 space-y-4 overflow-y-auto p-5 font-mono text-xs leading-6 text-white/80">
                <p className="text-lime-300">Sujal Srivastava · Applied AI Engineer</p>
                <p>Type <span className="text-lime-300">help</span> or choose a command.</p>
                {history.map((item) => (
                  <div key={item.id}>
                    <p className="text-lime-300">$ {item.command}</p>
                    <div className="mt-1 border-l border-white/15 pl-3">{item.output}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-2">
                {commands.map((command) => (
                  <button key={command} type="button" onClick={() => executeCommand(command)} className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/65 hover:border-lime-300/50 hover:text-lime-300">
                    {command}
                  </button>
                ))}
              </div>
              <form onSubmit={(event) => { event.preventDefault(); executeCommand(input); }} className="flex items-center gap-2 border-t border-white/10 bg-[#111314] px-4 py-3 font-mono text-xs">
                <span className="text-lime-300">$</span>
                <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} aria-label="Terminal command" placeholder="type a command" className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/35" />
                <button type="submit" aria-label="Run command" className="rounded p-1.5 text-white/70 hover:bg-white/10 hover:text-lime-300"><CornerDownLeft size={15} /></button>
              </form>
              </>}
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
