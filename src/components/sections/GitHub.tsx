"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { observeNearViewport } from "@/lib/observeNearViewport";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { Star, GitFork, ExternalLink, Copy, Check, Clock } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import WavingOctocat from "@/components/ui/WavingOctocat";
import GitHubContributionCalendar from "@/components/ui/GitHubContributionCalendar";
import { openProfileViewer } from "@/lib/profile-viewer";

/**
 * =========================================================================
 * ARCTIC MINIMAL DESIGN SYSTEM (GitHub Section Edition)
 * Inspired by icy landscapes, frozen glass, soft winter light & Scandinavian minimalism.
 *
 * Color System:
 * - Primary Background:   #F4F8FA (Pristine Arctic White)
 * - Secondary Background: #EAF1F5 (Glacial Frost Soft Gray-Blue)
 * - Card Background:      #FFFFFF / rgba(255,255,255,0.92) Frosted Glass
 * - Primary Accent:       #83B9D0 (Glacial Ice Blue)
 * - Secondary Accent:     #B9DCEB (Soft Winter Frost Blue)
 * - Deep Navy Text:       #172B3A (Deep Arctic Fjord Navy)
 * - Secondary Text:       #647887 (Cool Arctic Slate)
 * - Border:               #DCE7ED (Translucent Ice Crystal Border)
 * - Subtle Highlight:     #DDF3FA (Morning Ice Glaze)
 * =========================================================================
 */

interface GitHubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  color?: string;
  html_url?: string;
}

interface LanguageShare {
  name: string;
  percentage: number;
  color: string;
}

interface LatestCommit {
  repo: string;
  message: string;
  timeAgo: string;
  url: string;
}

const langColors: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  React: "#61dafb",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "C++": "#f34b7d",
  Batchfile: "#83B9D0",
  Shell: "#89e051",
  Other: "#647887",
};

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 1000));

  if (diffInSeconds < 60) return "just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) return `${diffInDays}d ago`;
  const diffInMonths = Math.floor(diffInDays / 30);
  return `${diffInMonths}mo ago`;
}

export default function GitHubActivity() {
  const { personal } = usePortfolioContent();
  const username = personal.githubUsername;
  const sectionRef = useRef<HTMLElement>(null);
  usePauseOffscreenAnimation(sectionRef);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<LanguageShare[]>([]);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const [latestCommit, setLatestCommit] = useState<LatestCommit | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [stats, setStats] = useState({
    reposCount: 0,
    followers: 0,
    starsCount: 0,
    contributionsCount: 293,
    isLive: false,
  });

  const handleTotalChange = useCallback((total: number) => {
    setStats((prev) => ({ ...prev, contributionsCount: total }));
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const controller = new AbortController();
    let hasFetched = false;

    const loadLiveGitHub = () => {
      if (hasFetched) return;
      hasFetched = true;

      const load = async () => {
        try {
          const [profileResponse, reposResponse, eventsResponse] = await Promise.all([
            fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
            fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100&page=1`, { signal: controller.signal }),
            fetch(`https://api.github.com/users/${username}/events/public?per_page=30`, { signal: controller.signal }),
          ]);

          if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub data unavailable");

          const [userData, firstPage, events] = await Promise.all([
            profileResponse.json(),
            reposResponse.json(),
            eventsResponse.ok ? eventsResponse.json() : Promise.resolve([]),
          ]);

          let repoList = Array.isArray(firstPage) ? firstPage : [];
          if (repoList.length === 100) {
            const nextPageResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100&page=2`, { signal: controller.signal });
            if (nextPageResponse.ok) {
              const nextPage = await nextPageResponse.json();
              if (Array.isArray(nextPage)) repoList = [...repoList, ...nextPage];
            }
          }

          if (controller.signal.aborted) return;

          const mappedRepos: GitHubRepo[] = repoList.slice(0, 4).map((repo: {
            name: string;
            description: string | null;
            stargazers_count: number;
            forks_count: number;
            language: string | null;
            html_url: string;
          }) => ({
            name: repo.name,
            description: repo.description || "No description provided.",
            stars: repo.stargazers_count || 0,
            forks: repo.forks_count || 0,
            language: repo.language || "Other",
            html_url: repo.html_url,
            color: langColors[repo.language || "Other"] || "#83B9D0",
          }));
          setRepos(mappedRepos);

          const counts: Record<string, number> = {};
          repoList.forEach((repo: { language: string | null }) => {
            if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1;
          });
          const languageTotal = Object.values(counts).reduce((sum, count) => sum + count, 0);
          if (languageTotal > 0) {
            const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
            const topLanguages = sorted.slice(0, 4);
            const remainder = sorted.slice(4).reduce((sum, item) => sum + item[1], 0);
            const breakdown: LanguageShare[] = topLanguages.map(([name, count]) => ({
              name,
              percentage: Math.max(1, Math.round((count / languageTotal) * 100)),
              color: langColors[name] || "#83B9D0",
            }));
            if (remainder > 0) {
              breakdown.push({
                name: "Others",
                percentage: Math.max(1, Math.round((remainder / languageTotal) * 100)),
                color: "#83B9D0",
              });
            }
            setLanguages(breakdown);
          }

          const totalStars = repoList.reduce((sum: number, repo: { stargazers_count?: number }) => sum + (repo.stargazers_count || 0), 0);
          setStats((current) => ({
            ...current,
            reposCount: userData.public_repos ?? repoList.length,
            followers: userData.followers ?? 0,
            starsCount: totalStars,
            isLive: true,
          }));

          if (Array.isArray(events) && events.length > 0) {
            const push = events.find((event: { type?: string }) => event.type === "PushEvent");
            const repoRaw = push?.repo?.name;
            if (repoRaw) {
              const rawMessage = push.payload?.commits?.[0]?.message || "Pushed new updates and commits";
              setLatestCommit({
                repo: repoRaw.replace(/^[^/]+\//, ""),
                message: rawMessage.split("\n")[0].trim().slice(0, 60),
                timeAgo: getRelativeTime(push.created_at || new Date().toISOString()),
                url: `https://github.com/${repoRaw}`,
              });
            }
          }
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return;
        } finally {
          if (!controller.signal.aborted) setHasLoaded(true);
        }
      };

      void load();
    };

    const stopObserving = observeNearViewport(el, loadLiveGitHub, "600px 0px");
    return () => {
      stopObserving();
      controller.abort();
    };
  }, [username]);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".gh-loader", {
        scale: 0.8,
        opacity: 0,
        duration: 0.45,
        ease: "back.out(1.7)",
        clearProps: "all",
      })
      .from(".gh-title-line-1", {
        x: -48,
        opacity: 0,
        duration: 0.6,
        ease: "expo.out",
        clearProps: "all",
      }, "-=0.35")
      .from(".gh-title-line-2", {
        y: -26,
        scale: 1.08,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.65,
        ease: "power3.out",
        clearProps: "all",
      }, "-=0.42")
      .from(".gh-profile-btn", {
        y: 15,
        opacity: 0,
        duration: 0.35,
        clearProps: "all",
      }, "-=0.3");
      if (sectionRef.current?.querySelector(".gh-ticker")) tl.from(".gh-ticker", {
        y: 20,
        opacity: 0,
        duration: 0.4,
        clearProps: "all",
      }, "-=0.25");
      tl.from(".gh-chart-card", {
        y: 20,
        opacity: 0,
        duration: 0.45,
        clearProps: "all",
      }, "-=0.25")
      .from(".gh-stat-card", {
        y: 16,
        opacity: 0,
        stagger: 0.08,
        duration: 0.35,
        clearProps: "all",
      }, "-=0.3");
      if (sectionRef.current?.querySelector(".gh-repo-card")) tl.from(".gh-repo-card", {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.4,
        clearProps: "all",
      }, "-=0.25");
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="github-activity-panel"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-surface via-sky-soft via-15% via-sky-soft via-40% to-ice text-blue-ink scroll-mt-24 pt-16 sm:pt-24 pb-28 md:pb-36 overflow-hidden"
    >
      {/* ========================================================
          AMBIENT ARCTIC LIGHTING & FROZEN CRYSTAL GEOMETRY
          Soft glacial blue orbs, winter light glow & minimal ice facets
          ======================================================== */}
      {/* Glacial Ice Glow Orbs */}
      <div className="absolute top-16 left-8 w-[520px] h-[520px] bg-[#83B9D0]/12 rounded-full blur-[140px] pointer-events-none mt-20" />
      <div className="absolute bottom-16 right-8 w-[580px] h-[580px] bg-[#B9DCEB]/22 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#DDF3FA]/35 rounded-full blur-[160px] pointer-events-none" />

      {/* Minimal Geometric Ice Crystal Lines Accent (Subtle Scandinavian Facets) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.22] stroke-[#83B9D0]"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <path d="M 80 120 L 260 220 L 160 380 Z" strokeWidth="0.75" strokeDasharray="3 6" />
        <path d="M 1320 180 L 1420 320 L 1240 420 Z" strokeWidth="0.75" strokeDasharray="4 8" />
        <path d="M 1200 780 L 1380 920 L 1260 1080 Z" strokeWidth="0.75" strokeDasharray="3 6" />
        <circle cx="260" cy="220" r="3" fill="#83B9D0" fillOpacity="0.4" />
        <circle cx="1420" cy="320" r="3" fill="#83B9D0" fillOpacity="0.4" />
        <circle cx="1380" cy="920" r="3" fill="#83B9D0" fillOpacity="0.4" />
      </svg>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        {/* ========================================================
            ARCTIC MINIMAL HEADER: Badge, Title & Profile Action
            ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>


            <div className="flex items-center gap-4 sm:gap-6">
              <div className="gh-loader shrink-0 flex items-center justify-center">
                <WavingOctocat size={64} />
              </div>
              <div className="gh-display-title overflow-hidden">
                <h2
                  className="font-dm-serif text-5xl sm:text-7xl md:text-8xl text-blue-ink leading-[0.96] tracking-tight select-none"
                  aria-label="GitHub Activity"
                >
                  <span className="gh-title-line-1 block">GitHub</span>
                  <span className="gh-title-line-2 block italic font-normal text-[#4A7D94] drop-shadow-[0_2px_15px_rgba(74,125,148,0.3)]">
                    Activity
                  </span>
                </h2>
              </div>
            </div>
          </div>

          {/* Minimal Scandinavian Action Button */}
          <motion.button
            type="button"
            onClick={() => openProfileViewer({ platform: "GitHub", url: personal.github || `https://github.com/${encodeURIComponent(personal.githubUsername)}` })}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="gh-profile-btn flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#172B3A] text-white text-sm font-medium hover:bg-[#12222E] hover:border-[#83B9D0] border border-blue-ink/30 transition-all cursor-pointer shadow-[0_4px_16px_rgba(23,43,58,0.18)] hover:shadow-[0_8px_24px_rgba(131,185,208,0.3)] self-start md:self-auto"
          >
            <GithubIcon size={16} className="text-[#B9DCEB]" /> @{personal.githubUsername}
            <ExternalLink size={13} className="text-[#83B9D0]" />
          </motion.button>
        </div>

        {/* ========================================================
            LIVE COMMIT TICKER (Frosted Glass Arctic Card)
            ======================================================== */}
        {latestCommit && (
          <div className="gh-ticker mb-8 p-3.5 sm:p-4 rounded-2xl bg-paper/90 backdrop-blur-md border border-blue-line flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0]/50 transition-colors">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#83B9D0] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#83B9D0]"></span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-blue-ink bg-sky-soft border border-blue-line px-2.5 py-0.5 rounded-full shrink-0">
                Live Activity
              </span>
              <span className="text-blue-ink font-medium truncate">
                Pushed to{" "}
                <span className="font-semibold text-blue-ink underline decoration-[#83B9D0] underline-offset-2">
                  {latestCommit.repo}
                </span>
                {latestCommit.message ? (
                  <span className="text-blue-copy hidden sm:inline font-normal">
                    {" "}— &ldquo;{latestCommit.message}&rdquo;
                  </span>
                ) : null}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-blue-copy text-xs font-mono ml-auto sm:ml-0 font-medium">
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-[#83B9D0]" /> {latestCommit.timeAgo}
              </span>
              <a
                href={latestCommit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-xs text-blue-ink font-semibold hover:text-[#83B9D0] transition-colors"
              >
                View <ExternalLink size={11} />
              </a>
            </div>
          </div>
        )}

        {/* ========================================================
            GITHUB CONTRIBUTION GRAPH & LANGUAGE BREAKDOWN
            Arctic Frosted Bento Card
            ======================================================== */}
        <div className="gh-chart-card bg-paper/95 backdrop-blur-md rounded-3xl border border-blue-line p-6 sm:p-8 mb-8 overflow-hidden shadow-[0_8px_35px_rgba(131,185,208,0.12)] hover:border-[#83B9D0]/60 transition-colors">
          <GitHubContributionCalendar
            username={personal.githubUsername}
            onTotalChange={handleTotalChange}
          />

          {/* Languages Segmented Progress Bar */}
          <div className="mt-8 pt-6 border-t border-blue-line">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-ink font-bold">
                Repository Language Mix
              </span>
              <span className="text-xs text-blue-copy font-mono font-medium">
                {stats.reposCount} Repositories Analyzed
              </span>
            </div>

            {/* Segmented bar with frosted track */}
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-sky-soft border border-blue-line gap-0.5 p-0.5">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500 hover:opacity-85"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Language badges */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3.5">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5 text-xs text-blue-ink">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-blue-copy font-mono text-[11px] font-semibold">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================
            GITHUB STATS OVERVIEW CARDS (Arctic Frosted Elevation)
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="gh-stat-card bg-paper/95 backdrop-blur-md rounded-2xl border border-blue-line p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-blue-ink mb-1 font-mono">
              {stats.isLive ? stats.reposCount : "—"}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-blue-copy text-sm font-mono font-medium">Public Repositories</p>
          </div>
          <div className="gh-stat-card bg-paper/95 backdrop-blur-md rounded-2xl border border-blue-line p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-blue-ink mb-1 font-mono">
              {stats.contributionsCount.toLocaleString()}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-blue-copy text-sm font-mono font-medium">Contributions in Last Year</p>
          </div>
          <div className="gh-stat-card bg-paper/95 backdrop-blur-md rounded-2xl border border-blue-line p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-blue-ink mb-1 font-mono">
              {stats.isLive ? stats.starsCount : "—"}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-blue-copy text-sm font-mono font-medium">Stars Across Repositories</p>
          </div>
        </div>

        {/* ========================================================
            TOP REPOSITORIES GRID (Arctic Frosted Cards with Ice Glow)
            ======================================================== */}
        <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue-muted">Recently updated repositories</h3>
        {repos.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {repos.map((repo) => (
              <div key={repo.name} className="gh-repo-card">
                <motion.article
                  whileHover={{ y: -4 }}
                  className="group h-full rounded-2xl border border-blue-line bg-paper/95 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#83B9D0] hover:shadow-[0_12px_35px_rgba(131,185,208,0.2)]"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <a href={repo.html_url || `${personal.github}/${repo.name}`} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 text-blue-ink transition-colors hover:text-blue-accent">
                      <GithubIcon size={16} className="shrink-0 text-blue-ink transition-colors group-hover:text-[#83B9D0]" />
                      <span className="truncate text-sm font-semibold">{repo.name}</span>
                      <ExternalLink size={12} className="shrink-0 text-blue-muted" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const cloneCmd = `git clone ${repo.html_url || `${personal.github}/${repo.name}`}.git`;
                        if (!navigator.clipboard) return;
                        void navigator.clipboard.writeText(cloneCmd).then(() => {
                          setCopiedRepo(repo.name);
                          window.setTimeout(() => setCopiedRepo(null), 2000);
                        });
                      }}
                      title="Copy git clone command"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-blue-line bg-sky-soft px-2.5 py-1 font-mono text-[11px] text-blue-ink transition-all hover:border-[#83B9D0] hover:bg-[#DDF3FA]"
                    >
                      {copiedRepo === repo.name ? <><Check size={11} className="text-blue-accent" /><span className="font-semibold text-blue-accent">Copied</span></> : <><Copy size={11} /><span>Clone</span></>}
                    </button>
                  </div>

                  <p className="mb-4 text-xs font-sans font-normal leading-relaxed text-blue-copy">{repo.description}</p>

                  <div className="flex items-center justify-between border-t border-blue-line pt-3 font-mono text-xs text-blue-copy">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full shadow-xs" style={{ background: repo.color || langColors[repo.language] || "#83B9D0" }} />
                      <span className="font-medium text-blue-ink">{repo.language}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Star size={11} className="text-[#83B9D0]" /><span className="font-semibold text-blue-ink">{repo.stars}</span></span>
                      <span className="flex items-center gap-1"><GitFork size={11} className="text-blue-copy" /><span className="font-semibold text-blue-ink">{repo.forks}</span></span>
                    </div>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-blue-line bg-paper/80 px-5 py-6 text-sm text-blue-muted">
            {hasLoaded ? "No public repositories were returned." : "Loading public repositories…"}
          </p>
        )}
      </div>
    </section>
  );
}
