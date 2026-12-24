"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap, useGSAP, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { attachHeadingTilt } from "@/lib/useHeadingTilt";
import SharinganLoader from "@/components/ui/SharinganLoader";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import ProjectGallery, { type ProjectsPayload } from "@/components/sections/ProjectGallery";
import ProjectInfrastructure, { useProjectHealth } from "./ProjectInfrastructure";
import {
  ArrowDown,
  Pin,
  TrendingUp,
  ShieldCheck,
  Zap,
  Activity,
  Cpu,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface ProjectShowcase {
  id: number;
  categoryNumber: string;
  tag: string;
  categoryBadge: string;
  visualType: "cloud" | "memory" | "practice";
  title: string;
  subtitle: string;
  description: string;
  metrics: { value: string; label: string; icon?: string }[];
  pills: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string | null;
  bgGradient: string;
  watermarkText: string;
  innerGlow: string;
  accentBadgeColor: string;
  period: string;
  image?: string;
  defaultPreviewImage?: string;
  demoVideo?: string;
}

const DEFAULT_PROJECT_PREVIEW = "/media/stock-purchase-preview.gif";

function ProjectActions({ project, compact = false }: { project: ProjectShowcase; compact?: boolean }) {
  const linkStyle = compact ? "px-2 py-1.5 text-[10px]" : "px-3 py-2 text-[11px] sm:px-3.5 sm:text-xs";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper/95 font-semibold text-ink shadow-sm backdrop-blur-md transition hover:border-accent hover:bg-accent-soft ${linkStyle}`}
          title={`Visit ${project.title}`}
        >
          <ExternalLink size={12} aria-hidden="true" />
          {compact ? "Live" : "Live site"}
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper/95 font-semibold text-ink shadow-sm backdrop-blur-md transition hover:border-accent hover:bg-accent-soft ${linkStyle}`}
          title={`View ${project.title} source on GitHub`}
        >
          <GithubIcon size={12} />
          {compact ? "Code" : "View code"}
        </a>
      )}
    </div>
  );
}

function buildProjectShowcases(portfolioProjects: ReturnType<typeof usePortfolioContent>["projects"]): ProjectShowcase[] {
  return portfolioProjects.filter((project) => project.featured).map((project, index) => ({
  id: project.id,
  categoryNumber: `0${index + 1}`,
  tag: project.tag,
  categoryBadge: project.id === 1 ? "IN PROGRESS" : "PROJECT",
  visualType: project.id === 1 ? "cloud" : project.id === 2 ? "memory" : "practice",
  title: project.title,
  subtitle: project.subtitle,
  description: project.description,
  metrics: project.metrics ?? [],
  pills: [project.period],
  techStack: project.tech,
  githubUrl: project.github,
  liveUrl: project.live,
  bgGradient: "from-[#17221b] via-[#26352a] to-[#111812]",
  watermarkText: project.title.toUpperCase(),
  innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(135,151,122,0.22),transparent_70%)]",
  accentBadgeColor: "#87977A",
  period: project.period,
  image: project.image,
  defaultPreviewImage: DEFAULT_PROJECT_PREVIEW,
  demoVideo: project.demoVideo,
  }));
}

export default function Projects() {
  const { projects: portfolioProjects, copy } = usePortfolioContent();
  const projectShowcases = buildProjectShowcases(portfolioProjects);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRailRef = useRef<HTMLDivElement>(null);
  const galleryPaneRef = useRef<HTMLDivElement>(null);
  const health = useProjectHealth(sectionRef);
  const [githubProjects, setGithubProjects] = useState<ProjectsPayload | null>(null);
  const [projectsStatus, setProjectsStatus] = useState<"loading" | "ready" | "error">("loading");

  // Pause continuous Sharingan CSS rotation when section is off-screen to preserve CPU
  usePauseOffscreenAnimation(sectionRef);
  const [activeTab, setActiveTab] = useState<Record<number, "overview" | "tech">>({});
  const [galleryActive, setGalleryActive] = useState(false);
  const [featuredHeight, setFeaturedHeight] = useState(0);
  const [stageHeight, setStageHeight] = useState(0);
  const [previewErrors, setPreviewErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let frame = 0;
    let currentMode = false;
    const updateLayout = () => {
      frame = 0;
      const pane = galleryPaneRef.current;
      if (!pane) return;
      const paneTop = pane.getBoundingClientRect().top + window.scrollY;
      const shouldCompact = window.innerWidth >= 1024 && window.scrollY + window.innerHeight * 0.84 >= paneTop;
      if (shouldCompact === currentMode) return;
      currentMode = shouldCompact;
      if (shouldCompact) {
        const featuredHeightNow = featuredRailRef.current?.scrollHeight ?? 0;
        setFeaturedHeight(featuredHeightNow);
        setStageHeight(featuredHeightNow + (galleryPaneRef.current?.scrollHeight ?? 0));
      }
      setGalleryActive(shouldCompact);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateLayout);
    };
    updateLayout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const pane = galleryPaneRef.current;
    if (!galleryActive || !pane) return;
    const resizeObserver = new ResizeObserver(() => {
      setStageHeight(featuredHeight + pane.scrollHeight);
    });
    resizeObserver.observe(pane);
    setStageHeight(featuredHeight + pane.scrollHeight);
    return () => resizeObserver.disconnect();
  }, [featuredHeight, galleryActive]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Project data unavailable");
        return response.json() as Promise<ProjectsPayload>;
      })
      .then((data) => {
        setGithubProjects(data);
        setProjectsStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setProjectsStatus("error");
      });

    return () => controller.abort();
  }, []);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const headerEl = headerRef.current;
      if (!headerEl) return;

      // Scroll-Triggered Entrance Animation for Header & Heading (Reliable early trigger & clearProps)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerEl,
          start: "top 92%",
          toggleActions: "restart none restart none",
        },
      });

      tl.fromTo(
        ".projects-loader",
        { scale: 0.6, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.65,
          ease: "back.out(1.7)",
          clearProps: "all",
        }
      )
        .fromTo(
          ".projects-word-reveal",
          {
            clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
            skewX: -12,
            letterSpacing: "0.14em",
            opacity: 0,
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            skewX: 0,
            letterSpacing: "-0.02em",
            opacity: 1,
            duration: 0.95,
            ease: "expo.out",
            clearProps: "all",
          },
          "-=0.25"
        )
        // Spin Sharingan 2 full rotations upon arrival/trigger (No continuous loop!)
        .fromTo(
          ".projects-loader .sharingon",
          { rotate: 0 },
          {
            rotate: 720,
            duration: 1.6,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .fromTo(
          ".projects-subtitle",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
          },
          "-=0.3"
        );

      // Trigger Sharingan spin whenever user scrolls to or re-enters the Projects component
      if (typeof window !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          onEnter: () => {
            gsap.to(".projects-loader .sharingon", {
              rotate: "+=720",
              duration: 1.5,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onEnterBack: () => {
            gsap.to(".projects-loader .sharingon", {
              rotate: "+=720",
              duration: 1.5,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
        });
      }

      // Interactive 3D Mouse Parallax Tilt on Heading (shared quickTo utility)
      const headingEl = headerEl.querySelector<HTMLElement>(".projects-display-heading");
      return attachHeadingTilt(headingEl, 14);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full pt-16 sm:pt-24 pb-28 sm:pb-36 bg-surface overflow-visible scroll-mt-24"
    >
      {/* Subtle Botanical Ambient Aura Background */}
      <div
        className="absolute top-10 left-1/4 w-96 h-96 bg-[#87977A]/[0.06] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 right-1/4 w-[30rem] h-[30rem] bg-mint/[0.12] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================
          SECTION HEADER: Nuance-Style Botanical Clean Title (Animated)
          ======================================================== */}
      <div
        ref={headerRef}
        className="relative z-10 w-full px-4 sm:px-8 lg:px-12 mb-12 sm:mb-16 md:mb-20 text-center flex flex-col items-center [perspective:1000px]"
      >


        {/* Display Title + Naruto Sharingan Loader Container (Click/Hover Interactive Trigger) */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-7 mb-4">
          <div
            className="projects-loader shrink-0 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
            onClick={() => {
              gsap.to(".projects-loader .sharingon", {
                rotate: "+=360",
                duration: 0.9,
                ease: "power2.out",
                overwrite: "auto",
              });
            }}
            onMouseEnter={() => {
              gsap.to(".projects-loader .sharingon", {
                rotate: "+=360",
                duration: 0.9,
                ease: "power2.out",
                overwrite: "auto",
              });
            }}
            title="Click or hover to trigger Sharingan spin"
          >
            <SharinganLoader className="scale-90 sm:scale-100 md:scale-110" />
          </div>
          <h2 className="projects-display-heading font-dm-serif text-6xl sm:text-8xl md:text-9xl lg:text-[108px] text-ink tracking-[-0.02em] leading-none select-none cursor-default">
            <span className="inline-block overflow-hidden py-2 px-3">
              <span className="projects-word-reveal inline-block will-change-transform italic font-normal text-sage drop-shadow-[0_2px_15px_rgba(90,110,82,0.25)]">
                {copy.projectsHeading}
              </span>
            </span>
          </h2>
        </div>

        {/* Purani Tagline (Original Production AI Architecture Subtitle) */}
        <p className="projects-subtitle text-muted max-w-xl text-center text-xs sm:text-sm font-mono tracking-wider uppercase leading-relaxed">
          {copy.projectsSubtitle}
        </p>
        <a href="#project-gallery" className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--surface-card)]">
          {copy.projectGalleryLink} <ArrowDown size={15} aria-hidden />
        </a>
      </div>

      {/* ========================================================
          STICKY STACKING CARDS DECK (Nuance Portfolio V2 Style)
          0-lag native CSS stacking with tiered offsets
          ======================================================== */}
      <motion.div layout transition={{ layout: { type: "spring", stiffness: 125, damping: 28 } }} className={`relative z-10 grid w-full items-start gap-5 px-4 sm:px-8 lg:px-12 overflow-visible ${galleryActive ? "lg:grid-cols-[minmax(15rem,25fr)_minmax(0,70fr)]" : "grid-cols-1"}`}>
        <motion.div layout ref={featuredRailRef} style={galleryActive ? { minHeight: stageHeight } : undefined} className="relative min-w-0 overflow-visible">
          <motion.div layout className={galleryActive ? "lg:sticky lg:top-24 lg:max-h-[calc(100dvh-112px)] lg:overflow-y-auto lg:pr-1" : ""}>
        {projectShowcases.map((project, index) => {
          const currentTab = activeTab[project.id] || "overview";
          const repositoryName = project.githubUrl.split("/").at(-1)?.toLowerCase() ?? "";
          const repository = githubProjects?.pinned.find((repository) => repository.name.toLowerCase() === repositoryName);

          return (
            <motion.div
              layout
              key={project.id}
              id={`project-showcase-${project.id}`}
              className={`deck-card-wrapper w-full ${galleryActive ? "relative mb-2" : "relative mb-10 sm:mb-14 lg:sticky"}`}
              style={{
                "--deck-top": `${88 + index * 58}px`,
                top: galleryActive ? undefined : `calc(88px + ${index * 58}px)`,
                zIndex: 10 + index,
              } as React.CSSProperties}
            >
              {/* Outer Card Shell with Framer Nuance Styling */}
              <motion.div layout className={`relative w-full bg-paper border border-ink/10 overflow-hidden transition-all duration-500 ${galleryActive ? "rounded-2xl p-2 shadow-md" : "rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] shadow-[0_25px_60px_-15px_rgba(38,53,42,0.12),0_2px_8px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10 xl:p-12 hover:shadow-[0_30px_70px_-15px_rgba(38,53,42,0.18)]"}`}>
                {!galleryActive && (
                  <div className="absolute right-3 top-3 z-20 sm:right-4 sm:top-4">
                    <ProjectActions project={project} />
                  </div>
                )}
                <div className={galleryActive ? "hidden" : "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"}>
                  
                  {/* ==================== LEFT COLUMN: Project Details ==================== */}
                  <div className="lg:col-span-5 flex flex-col justify-between order-2 lg:order-1">
                    {/* Top: Metadata, Title, Description */}
                    <div>
                      {/* Category Label with Pill Badge */}
                      <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                        <span className="font-mono text-xs uppercase text-accent font-bold tracking-wider">
                          {`${project.categoryNumber} // ${project.tag}`}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold bg-card text-ink/80 border border-[#87977A]/25 uppercase">
                          <Pin size={11} aria-hidden /> Pinned
                        </span>
                      </div>

                      {/* Editorial Project Title (Nuance Serif Presentation) */}
                      <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] leading-[1.10] text-ink font-normal tracking-[-0.015em] mb-4">
                        <span>{project.title}</span>
                        <span className="block font-sans text-base sm:text-lg font-medium tracking-normal mt-1 text-muted">
                          — {project.subtitle}
                        </span>
                      </h3>

                      {/* Mini Switcher Tabs: Overview vs Tech Architecture */}
                      <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-ink/[0.08] w-fit mb-5">
                        <button
                          type="button"
                          aria-pressed={currentTab === "overview"}
                          onClick={() => setActiveTab((prev) => ({ ...prev, [project.id]: "overview" }))}
                          className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                            currentTab === "overview"
                              ? "bg-paper text-ink shadow-xs font-semibold"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          Overview
                        </button>
                        <button
                          type="button"
                          aria-pressed={currentTab === "tech"}
                          onClick={() => setActiveTab((prev) => ({ ...prev, [project.id]: "tech" }))}
                          className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                            currentTab === "tech"
                              ? "bg-paper text-ink shadow-xs font-semibold"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          Architecture & Stack
                        </button>
                      </div>

                      {/* Tab 1: Overview */}
                      {currentTab === "overview" && (
                        <div className="space-y-5 animate-in fade-in duration-200">
                          <p className="text-copy text-sm sm:text-[15px] leading-relaxed">
                            {project.description}
                          </p>

                          <ProjectInfrastructure repository={repositoryName} health={health} />

                          {/* Highlight Metric Badges */}
                          {project.metrics.length > 0 && <div className="grid grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-2xl bg-surface/85 border border-ink/[0.08] shadow-2xs">
                            {project.metrics.map((metric, mIdx) => (
                              <div key={mIdx} className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-card flex items-center justify-center text-ink shrink-0 border border-[#87977A]/20">
                                  {metric.icon === "shield" && <ShieldCheck size={16} className="text-accent" />}
                                  {metric.icon === "zap" && <Zap size={16} className="text-accent" />}
                                  {metric.icon === "trending" && <TrendingUp size={16} className="text-accent" />}
                                  {metric.icon === "activity" && <Activity size={16} className="text-accent" />}
                                  {metric.icon === "sparkles" && <Sparkles size={16} className="text-accent" />}
                                  {metric.icon === "cpu" && <Cpu size={16} className="text-accent" />}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-lg sm:text-xl font-bold text-ink tracking-tight leading-tight">
                                    {metric.value}
                                  </span>
                                  <span className="text-[10px] sm:text-[11px] font-mono text-muted uppercase mt-0.5">
                                    {metric.label}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>}
                        </div>
                      )}
                      {/* Tab 2: Tech Architecture */}
                      {currentTab === "tech" && (
                        <div className="space-y-4 animate-in fade-in duration-200">
                          <p className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                            Core engineering stack
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-[#87977A]/30 text-xs font-semibold text-ink"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#87977A]" />
                                {tech}
                              </span>
                            ))}
                          </div>
                          {repository ? (
                            <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--ink)]">
                              <p>{repository.stars} stars · Last pushed {new Date(repository.pushedAt).toLocaleDateString()}</p>
                              {repository.workflow ? (
                                <a href={repository.workflow.url} target="_blank" rel="noopener noreferrer" className="underline">
                                  {repository.workflow.name} · {repository.workflow.conclusion || repository.workflow.status}
                                </a>
                              ) : <p>No public CI results available</p>}
                            </div>
                          ) : (
                            <p className="text-sm text-[var(--muted)]">{projectsStatus === "loading" ? "Checking GitHub…" : "Repository data unavailable"}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom: Pill Chips & CTAs */}
                    <div className="pt-6 border-t border-ink/[0.08] flex flex-wrap items-center justify-between gap-4 mt-6">
                      {/* Tag Chips */}
                      <div className="flex flex-wrap items-center gap-2">
                        {project.pills.map((pill, pIdx) => (
                          <span
                            key={pIdx}
                            className="inline-flex items-center px-3 py-1.5 rounded-full bg-card text-ink text-[11px] sm:text-xs font-mono font-medium border border-[#87977A]/25"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* ==================== RIGHT COLUMN: Visual Showcase ==================== */}
                  <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
                    <div className={`relative w-full h-[320px] sm:h-[420px] lg:h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-[24px] sm:rounded-[30px] overflow-hidden border border-ink/15 shadow-xl bg-gradient-to-br ${project.bgGradient}`}>
                      <div className={`absolute inset-0 ${project.innerGlow}`} />
                      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                          Project {project.categoryNumber} / {project.categoryBadge}
                        </p>
                        {project.demoVideo ? (
                          <div
                            className="group relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/15 bg-black"
                            role="group"
                            aria-label={`${project.title} preview; hover to play`}
                            onPointerEnter={(event) => {
                              if (event.pointerType === "touch" || previewErrors[project.id]) return;
                              const video = event.currentTarget.querySelector("video");
                              if (video) {
                                void video.play().catch((error: unknown) => {
                                  if (error instanceof Error && error.name === "AbortError") return;
                                  console.error(`Unable to play the ${project.title} preview.`, error);
                                  setPreviewErrors((current) => ({ ...current, [project.id]: true }));
                                });
                              }
                            }}
                            onPointerLeave={(event) => {
                              const video = event.currentTarget.querySelector("video");
                              if (!video) return;
                              video.pause();
                              video.currentTime = 0;
                            }}
                          >
                            {(project.defaultPreviewImage || project.image) && (
                              <Image
                                src={project.defaultPreviewImage || project.image!}
                                alt="Stock purchase animation used as the default project preview"
                                fill
                                sizes="(max-width: 1024px) 90vw, 55vw"
                                className={`object-cover object-center transition-opacity duration-300 ${previewErrors[project.id] ? "" : "group-hover:opacity-0"}`}
                              />
                            )}
                            {!previewErrors[project.id] && (
                              <video
                                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                muted
                                loop
                                playsInline
                                controls={false}
                                disablePictureInPicture
                                controlsList="nodownload nofullscreen noremoteplayback"
                                preload="none"
                                poster={project.image}
                                aria-hidden="true"
                                tabIndex={-1}
                                onError={() => setPreviewErrors((current) => ({ ...current, [project.id]: true }))}
                              >
                                <source src={project.demoVideo} type="video/mp4" />
                              </video>
                            )}
                            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/85 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              Hover to play
                            </span>
                            {previewErrors[project.id] && <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white">Preview unavailable</span>}
                          </div>
                        ) : project.defaultPreviewImage || project.image ? (
                          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/15">
                            <Image
                              src={project.defaultPreviewImage || project.image!}
                              alt="Stock purchase animation used as the default project preview"
                              fill
                              sizes="(max-width: 1024px) 90vw, 55vw"
                              className="object-cover object-center"
                            />
                          </div>
                        ) : (
                          <>
                            {project.visualType === "cloud" && (
                              <div className="grid grid-cols-3 items-center gap-3 text-center font-mono text-xs text-white">
                                {project.techStack.slice(-3).map((provider) => <span key={provider} className="rounded-lg border border-white/20 bg-white/10 px-3 py-4">{provider}</span>)}
                                <span className="col-span-3 mx-auto text-lime-200">↓ Agent diagnosis & remediation ↓</span>
                              </div>
                            )}
                            {project.visualType === "memory" && (
                              <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-white">
                                {["SQL", "Graph", "Text"].map((source) => <span key={source} className="rounded-full border border-white/20 bg-white/10 px-4 py-3">{source}</span>)}
                                <span className="text-lime-200">→ Replay →</span>
                                <span className="rounded-xl border border-lime-200/30 bg-lime-200/10 px-4 py-3">Multi-hop answers</span>
                              </div>
                            )}
                            {project.visualType === "practice" && (
                              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#111812]/80 font-mono text-xs text-white/80 shadow-2xl">
                                <div className="flex gap-1.5 border-b border-white/10 px-4 py-3"><span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-300" /><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="ml-auto text-white/45">sandbox / result</span></div>
                                <div className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 p-5"><span>problem_set.py</span><span className="text-lime-200">100+ problems</span><span>container grader</span><span className="text-lime-200">&lt;2 s median</span></div>
                              </div>
                            )}
                          </>
                        )}
                        <h4 className="font-editorial text-3xl text-white/85 sm:text-4xl">{project.title}</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span key={tech} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/85">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
                <div className={galleryActive ? "flex min-h-[72px] flex-wrap items-center gap-3 px-2 py-2" : "hidden"}>
                  <span className="relative h-12 w-[68px] shrink-0 overflow-hidden rounded-xl bg-surface-card">
                    {(project.defaultPreviewImage || project.image) && <Image src={project.defaultPreviewImage || project.image!} alt="" fill sizes="68px" className="object-cover object-center" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-muted">{project.categoryNumber} · Pinned</span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-ink">{project.title}</span>
                    <span className="block truncate text-[10px] text-copy">{project.tag}</span>
                  </span>
                  <ProjectActions project={project} compact />
                </div>
              </motion.div>
            </motion.div>
          );
        })}
          </motion.div>
        </motion.div>

        <motion.div layout ref={galleryPaneRef} style={galleryActive ? { marginTop: featuredHeight } : undefined} className="min-w-0">
          <ProjectGallery
            projects={githubProjects?.gallery ?? []}
            contributions={githubProjects?.contributions ?? []}
            libraries={githubProjects?.libraries ?? []}
            status={projectsStatus}
            health={health}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
