"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, GitFork, Search, Star } from "lucide-react";
import ProjectInfrastructure, { type HealthState } from "./ProjectInfrastructure";
import OpenSourceGallery from "@/components/sections/OpenSourceGallery";
import LibraryGallery from "@/components/sections/LibraryGallery";
import cachedProjects from "@/lib/project-gallery-cache.json";

export interface GalleryProject {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export interface PinnedRepositoryStatus {
  name: string;
  stars: number;
  pushedAt: string;
  homepage: string | null;
  workflow: { name: string; status: string; conclusion: string | null; url: string; createdAt: string } | null;
}

export interface ProjectsPayload {
  pinned: PinnedRepositoryStatus[];
  gallery: GalleryProject[];
  contributions: GalleryProject[];
  libraries: GalleryProject[];
}

type GalleryView = "all" | "open-source" | "libraries";
const PAGE_SIZE = 6;
const monthYear = new Intl.DateTimeFormat("en", { year: "numeric", month: "short", timeZone: "UTC" });

export default function ProjectGallery({
  projects,
  contributions,
  libraries,
  status,
  health,
}: {
  projects: GalleryProject[];
  contributions: GalleryProject[];
  libraries: GalleryProject[];
  status: "loading" | "ready" | "error";
  health: HealthState;
}) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [page, setPage] = useState(0);
  const [view, setView] = useState<GalleryView>("all");

  // Ship a small snapshot from the same public GitHub feed for outages and rate limits.
  const allRepositories: GalleryProject[] = status === "ready" ? projects : cachedProjects;
  const repositories: GalleryProject[] = view === "all" ? allRepositories : status === "ready"
    ? (view === "open-source" ? contributions : libraries)
    : allRepositories.filter((project) => {
      const topics = project.topics.map((topic) => topic.toLowerCase().replace(/[_\s]+/g, "-"));
      return view === "open-source"
        ? topics.some((topic) => ["open-source", "open-source-contribution", "open-source-contributions", "opensource", "contribution", "contributions"].includes(topic))
        : topics.some((topic) => ["library", "libraries"].includes(topic));
    });
  const languages = [...new Set(repositories.map((project) => project.language).filter((value): value is string => Boolean(value)))].sort();
  const query = search.trim().toLowerCase();
  const filtered = repositories.filter((project) => {
    const searchable = [project.name, project.description, project.language, ...project.topics].join(" ").toLowerCase();
    return searchable.includes(query) && (!language || project.language === language);
  });
  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div id="project-gallery" className="relative z-10 mt-0 min-w-0 w-full scroll-mt-28 text-[var(--ink)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Public repositories · GitHub topics</p>
          <h3 className="mt-2 font-editorial text-4xl sm:text-5xl">{view === "open-source" ? "Open source gallery" : view === "libraries" ? "Libraries gallery" : "Project gallery"}</h3>
        </div>
        <p role="status" className="text-sm text-[var(--muted)]">
          {view === "open-source" ? "Authored pull requests · full discussion threads" : status === "ready" ? `${view === "libraries" ? repositories.length + " tagged libraries" : filtered.length + " of " + repositories.length + " repositories"}` :
            status === "loading" ? "Updating from GitHub…" : "GitHub unavailable · Showing saved projects"}
        </p>
      </div>

      <div role="group" aria-label="Repository gallery" className="my-5 flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-1">
        {(["all", "open-source", "libraries"] as GalleryView[]).map((item) => (
          <button key={item} type="button" aria-pressed={view === item} onClick={() => { setView(item); setPage(0); }}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${view === item ? "bg-paper text-[var(--ink)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>
            {item === "all" ? "All projects" : item === "open-source" ? "Open source contributions" : "Libraries"}
          </button>
        ))}
      </div>

      {view === "open-source" ? <OpenSourceGallery /> : view === "libraries" ? <LibraryGallery items={repositories} /> : <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-xl border border-[var(--border)] bg-paper px-3 py-2.5 focus-within:border-[var(--accent)]">
          <Search size={16} aria-hidden />
          <span className="sr-only">Search projects</span>
          <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(0); }}
            placeholder="Search repositories or topics" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]" />
        </label>
        <select aria-label="Filter by language" value={language} onChange={(event) => { setLanguage(event.target.value); setPage(0); }}
          className="max-w-full rounded-xl border border-[var(--border)] bg-paper px-3 py-2.5 text-sm">
          <option value="">All languages</option>
          {languages.map((item) => <option key={item}>{item}</option>)}
        </select>
        {pages > 1 && (
          <nav aria-label="Project pages" className="ml-auto flex items-center gap-2">
            <button type="button" aria-label="Previous projects" onClick={() => setPage(page - 1)} disabled={!page}
              className="cursor-pointer rounded-full border border-[var(--border)] p-2.5 hover:bg-[var(--surface-card)] disabled:cursor-default disabled:opacity-35">
              <ChevronLeft size={16} aria-hidden />
            </button>
            <span aria-live="polite" className="font-mono text-xs">{page + 1} / {pages}</span>
            <button type="button" aria-label="Next projects" onClick={() => setPage(page + 1)} disabled={page + 1 >= pages}
              className="cursor-pointer rounded-full border border-[var(--border)] p-2.5 hover:bg-[var(--surface-card)] disabled:cursor-default disabled:opacity-35">
              <ChevronRight size={16} aria-hidden />
            </button>
          </nav>
        )}
      </div>

      {visible.length ? (
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article key={project.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[var(--border)] bg-paper p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                {project.language && <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" />{project.language}</span>}
                <time className="ml-auto" dateTime={project.updatedAt}>Updated {monthYear.format(new Date(project.updatedAt))}</time>
              </div>
              <h4>
                <a href={project.url} target="_blank" rel="noopener noreferrer" title={project.name}
                  className="inline-flex w-full items-center justify-between gap-2 font-semibold hover:underline">
                  <span className="truncate">{project.name}</span>
                  <ArrowUpRight size={16} className="shrink-0" aria-hidden />
                </a>
              </h4>
              {project.description && <p className="line-clamp-2 text-sm text-[var(--muted)]">{project.description}</p>}
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--muted)]">
                <span className="inline-flex items-center gap-1"><Star size={13} aria-hidden /> {project.stars}<span className="sr-only"> stars</span></span>
                <span className="inline-flex items-center gap-1"><GitFork size={13} aria-hidden /> {project.forks}<span className="sr-only"> forks</span></span>
                {project.topics.slice(0, 2).map((topic) => <span key={topic} className="truncate">#{topic}</span>)}
              </div>
              <ProjectInfrastructure repository={project.name} health={health} compact />
            </article>
          ))}
        </div>
      ) : (
        <p className="py-5 text-sm">
          {view === "all" ? "No repositories match this search." : `No ${view === "open-source" ? "open source contributions" : "libraries"} match the selected GitHub topics.`}{" "}
          <button type="button" className="cursor-pointer font-semibold underline" onClick={() => { setSearch(""); setLanguage(""); setPage(0); }}>
            Clear filters
          </button>
        </p>
      )}
      </>}
    </div>
  );
}
