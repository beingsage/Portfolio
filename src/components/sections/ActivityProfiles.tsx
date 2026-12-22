"use client";

import { useState, type ReactNode } from "react";
import { Braces, Briefcase, Clapperboard, PenLine } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import LeetCodeActivity from "@/components/sections/LeetCodeActivity";
import MediaGallery from "@/components/sections/MediaGallery";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";

type Platform = "github" | "leetcode" | "linkedin" | "hashnode" | "youtube";

const platforms: Array<{ id: Platform; label: string; icon: ReactNode }> = [
  { id: "github", label: "GitHub", icon: <GithubIcon size={16} /> },
  { id: "leetcode", label: "LeetCode", icon: <Braces size={16} /> },
  { id: "linkedin", label: "LinkedIn", icon: <Briefcase size={16} /> },
  { id: "hashnode", label: "Hashnode", icon: <PenLine size={16} /> },
  { id: "youtube", label: "YouTube", icon: <Clapperboard size={16} /> },
];

export default function ActivityProfiles({ children }: { children: ReactNode }) {
  const { experience, personal } = usePortfolioContent();
  const [activePlatform, setActivePlatform] = useState<Platform>("github");
  const workExperience = experience.filter((item) => item.type === "work");

  return (
    <section id="github" className="w-full bg-ice">
      <div className="sticky top-[72px] z-40 border-b border-blue-ink/10 bg-ice/95 shadow-sm backdrop-blur-md">
        <div className="w-full px-4 py-4 sm:px-8 sm:py-5 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-muted">Activity streams</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <h2 className="font-editorial text-4xl text-blue-ink sm:text-5xl">Profiles &amp; activity.</h2>
            <nav aria-label="Activity profiles" className="flex max-w-full snap-x gap-1 overflow-x-auto rounded-xl border border-blue-line bg-paper/80 p-1">
              {platforms.map(({ id, label, icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activePlatform === id}
                  onClick={() => setActivePlatform(id)}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                    activePlatform === id
                      ? "bg-[#172B3A] text-white shadow-sm"
                      : "text-blue-muted hover:bg-sky-soft hover:text-blue-ink"
                  }`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="mt-4" aria-live="polite">
        {activePlatform === "github" ? (
          children
        ) : activePlatform === "leetcode" ? (
          <LeetCodeActivity />
        ) : activePlatform === "linkedin" ? (
          <section aria-labelledby="linkedin-activity-title" className="bg-ice px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
            <div className="w-full">
              <header className="flex flex-wrap items-end justify-between gap-5 border-b border-blue-ink/15 pb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-muted">Professional network</p>
                  <h2 id="linkedin-activity-title" className="mt-3 font-editorial text-4xl text-blue-ink sm:text-6xl">LinkedIn activity.</h2>
                </div>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-blue-ink/15 bg-paper px-4 py-2 text-sm text-blue-ink transition hover:border-[#83B9D0]">
                  Open profile <Briefcase size={15} aria-hidden="true" />
                </a>
              </header>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-blue-line bg-paper p-5 shadow-sm"><p className="font-editorial text-2xl text-blue-ink sm:text-3xl">{personal.role}</p><p className="mt-2 text-xs uppercase tracking-wider text-blue-muted">Current focus</p></div>
                <div className="rounded-2xl border border-blue-line bg-paper p-5 shadow-sm"><p className="font-editorial text-2xl text-blue-ink sm:text-3xl">{personal.location}</p><p className="mt-2 text-xs uppercase tracking-wider text-blue-muted">Location</p></div>
                <div className="rounded-2xl border border-blue-line bg-paper p-5 shadow-sm"><p className="font-editorial text-2xl text-blue-ink sm:text-3xl">{workExperience.length}</p><p className="mt-2 text-xs uppercase tracking-wider text-blue-muted">Experience entries</p></div>
              </div>
              <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.5fr)]">
                <div className="rounded-2xl border border-blue-line bg-paper p-5 shadow-sm sm:p-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-blue-muted">Professional experience</h3>
                  <div className="mt-4 space-y-3">
                    {workExperience.map((item) => (
                      <article key={`${item.company}-${item.period}`} className="rounded-xl border border-blue-line bg-ice/65 p-4 sm:p-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-blue-ink">{item.title} · {item.company}</h4>
                          <span className="font-mono text-xs text-blue-muted">{item.period}</span>
                        </div>
                        <p className="mt-2 max-w-3xl text-sm leading-6 text-blue-copy">{item.description}</p>
                        <p className="mt-2 text-xs text-blue-muted">{item.tech.join(" · ")}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <aside className="rounded-2xl border border-blue-line bg-paper p-5 shadow-sm sm:p-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-blue-muted">Profile</h3>
                  <p className="mt-3 text-lg font-semibold text-blue-ink">{personal.name}</p>
                  <p className="mt-1 text-sm text-blue-copy">{personal.subtitle}</p>
                  <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-accent hover:underline">
                    View LinkedIn profile <span aria-hidden="true">↗</span>
                  </a>
                </aside>
              </div>
            </div>
          </section>
        ) : activePlatform === "hashnode" ? (
          <MediaGallery source="blogs" />
        ) : activePlatform === "youtube" ? (
          <MediaGallery source="videos" />
        ) : (
          <div />
        )}
      </div>
    </section>
  );
}
