import { getPortfolioContent } from "@/lib/portfolio-content";
import { todayInIndia } from "@/lib/activity";
import {
  getGitHubContributions,
  getHashnodePublishedActivity,
  getLeetCodeActivity,
  getYouTubePublishedActivity,
  type ProfileActivityDay,
  type ProfileActivitySource,
  type ProfileActivitySourceStatus,
} from "@/lib/profile-activity";

type SourceResult<T> = { status: "ready"; value: T } | { status: "unavailable"; value: null };

async function loadSource<T>(load: () => Promise<T>): Promise<SourceResult<T>> {
  try {
    return { status: "ready", value: await load() };
  } catch {
    return { status: "unavailable", value: null };
  }
}

function hashnodeUsername(profileUrl: string) {
  try {
    const username = new URL(profileUrl).pathname.match(/@([^/]+)/)?.[1];
    return username ? decodeURIComponent(username) : "sujal-beingsage";
  } catch {
    return "sujal-beingsage";
  }
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function GET() {
  const content = await getPortfolioContent();
  const githubUsername = /^[A-Za-z0-9-]+$/.test(content.personal.githubUsername)
    ? content.personal.githubUsername
    : "beingsage";

  const [github, leetcode, hashnode, youtube] = await Promise.all([
    loadSource(() => getGitHubContributions(githubUsername)),
    loadSource(getLeetCodeActivity),
    loadSource(() => getHashnodePublishedActivity(hashnodeUsername(content.personal.hashnode))),
    loadSource(getYouTubePublishedActivity),
  ]);

  const statuses: Record<ProfileActivitySource, ProfileActivitySourceStatus> = {
    github: github.status,
    leetcode: leetcode.status,
    hashnode: hashnode.status,
    youtube: youtube.status,
  };
  const totals = new Map<string, ProfileActivityDay>();
  const add = (date: string, source: ProfileActivitySource, count: number) => {
    if (!validDate(date) || !Number.isFinite(count) || count < 1) return;
    const day = totals.get(date) ?? { date, total: 0, github: 0, leetcode: 0, hashnode: 0, youtube: 0 };
    day[source] += count;
    day.total += count;
    totals.set(date, day);
  };

  if (github.status === "ready") {
    for (const contribution of github.value) add(contribution.date, "github", contribution.count);
  }
  if (leetcode.status === "ready") {
    for (const [date, count] of Object.entries(leetcode.value.calendar)) add(date, "leetcode", count);
  }
  if (hashnode.status === "ready") {
    for (const post of hashnode.value) add(post.publishedAt.slice(0, 10), "hashnode", 1);
  }
  if (youtube.status === "ready") {
    for (const video of youtube.value) add(video.publishedAt.slice(0, 10), "youtube", 1);
  }

  return Response.json({
    today: todayInIndia(),
    refreshedAt: new Date().toISOString(),
    statuses,
    days: [...totals.values()].sort((first, second) => second.date.localeCompare(first.date)),
  }, { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" } });
}
