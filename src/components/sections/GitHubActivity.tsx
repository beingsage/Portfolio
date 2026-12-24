"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { usePortfolioContent } from "@/components/studio/PortfolioContentProvider";
import { openProfileViewer } from "@/lib/profile-viewer";

type Profile = { public_repos: number; followers: number; html_url: string };
type Repository = { id: number; name: string; description: string | null; html_url: string; stargazers_count: number; language: string | null; updated_at: string };
type Activity = { repo: { name: string }; created_at: string; type: string };

export default function GitHubActivity() {
  const { personal } = usePortfolioContent();
  const username = personal.githubUsername || process.env.NEXT_PUBLIC_GITHUB_USERNAME || "";
  const [profile, setProfile] = useState<Profile | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [latestActivity, setLatestActivity] = useState<Activity | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(username ? "loading" : "idle");

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();
    Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { signal: controller.signal }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=4`, { signal: controller.signal }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events?per_page=20`, { signal: controller.signal }),
    ])
      .then(async ([profileResponse, reposResponse, eventsResponse]) => {
        if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub profile unavailable");
        const [profileData, repoData, eventData] = await Promise.all([
          profileResponse.json() as Promise<Profile>,
          reposResponse.json() as Promise<Repository[]>,
          eventsResponse.ok ? eventsResponse.json() as Promise<Activity[]> : Promise.resolve([]),
        ]);
        setProfile(profileData);
        setRepositories(repoData.slice(0, 4));
        setLatestActivity(eventData.find((event) => event.type === "PushEvent") ?? null);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setStatus("error");
      });

    return () => controller.abort();
  }, [username]);

  return (
    <section id="github" className="scroll-mt-24 bg-[#F4F8FA] px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[#172B3A]/15 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#647887]">Open source</p>
            <h2 className="mt-3 font-editorial text-4xl text-[#172B3A] sm:text-6xl">GitHub activity.</h2>
          </div>
          {username && <button type="button" onClick={() => openProfileViewer({ platform: "GitHub", url: profile?.html_url ?? `https://github.com/${encodeURIComponent(username)}` })} className="inline-flex items-center gap-2 rounded-full border border-[#172B3A]/15 bg-white px-4 py-2 text-sm text-[#172B3A] hover:border-[#83B9D0]">View profile <ArrowUpRight size={15} /></button>}
        </div>

        {!username ? (
          <div className="mt-8 flex min-h-44 flex-col justify-center border-b border-[#172B3A]/10 py-8">
            <div className="flex items-center gap-3 text-[#172B3A]"><GithubIcon size={20} /><h3 className="text-lg font-semibold">GitHub profile not linked</h3></div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647887]">Your resume lists GitHub and repository links as TODO. Add your GitHub username to enable live repository and activity data here.</p>
          </div>
        ) : status === "loading" ? (
          <p className="mt-8 border-b border-[#172B3A]/10 py-8 font-mono text-sm text-[#647887]">Loading public GitHub activity…</p>
        ) : status === "error" ? (
          <p className="mt-8 border-b border-[#172B3A]/10 py-8 text-sm text-[#647887]">GitHub is temporarily unavailable. The live activity feed will retry when the page is reloaded.</p>
        ) : profile ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-6 border-b border-[#172B3A]/10 pb-8 sm:grid-cols-3">
              <div><p className="font-editorial text-4xl text-[#172B3A]">{profile.public_repos}</p><p className="mt-1 text-xs uppercase tracking-wider text-[#647887]">Public repositories</p></div>
              <div><p className="font-editorial text-4xl text-[#172B3A]">{profile.followers}</p><p className="mt-1 text-xs uppercase tracking-wider text-[#647887]">Followers</p></div>
              <div><p className="font-editorial text-4xl text-[#172B3A]">{repositories.length}</p><p className="mt-1 text-xs uppercase tracking-wider text-[#647887]">Recently updated</p></div>
            </div>
            {latestActivity && <p className="border-b border-[#172B3A]/10 py-4 text-sm text-[#647887]">Recent push · <span className="font-medium text-[#172B3A]">{latestActivity.repo.name.split("/").at(-1)}</span> · {new Date(latestActivity.created_at).toLocaleDateString()}</p>}
            <div className="divide-y divide-[#172B3A]/10">
              {repositories.map((repository) => (
                <a key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer" className="flex flex-wrap items-center justify-between gap-3 py-5 text-[#172B3A] hover:text-[#287897]">
                  <span><strong>{repository.name}</strong><span className="ml-3 text-sm text-[#647887]">{repository.description}</span></span>
                  <span className="flex items-center gap-4 text-xs text-[#647887]">{repository.language && <span>{repository.language}</span>}<span className="inline-flex items-center gap-1"><Star size={13} />{repository.stargazers_count}</span></span>
                </a>
              ))}
            </div>
          </>
        ) : status === "ready" ? <p className="mt-8 text-sm text-[#647887]">No public repositories were returned for this profile.</p> : null}
      </div>
    </section>
  );
}