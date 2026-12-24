export const PROFILE_ACTIVITY_REVALIDATE_SECONDS = 1800;

export type ProfileActivitySource = "github" | "leetcode" | "hashnode" | "youtube";
export type ProfileActivitySourceStatus = "ready" | "unavailable";

export type ProfileActivityDay = {
  date: string;
  total: number;
  github: number;
  leetcode: number;
  hashnode: number;
  youtube: number;
};

type GitHubContributionResponse = {
  contributions?: Array<{ date: string; count: number }>;
};

type LeetCodeResponse = {
  data?: {
    matchedUser?: {
      username: string;
      profile?: { ranking?: number };
      submitStats?: { acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }> };
      currentCalendar?: { totalActiveDays?: number; submissionCalendar?: string };
      previousCalendar?: { submissionCalendar?: string };
    } | null;
    recentAcSubmissionList?: Array<{ title: string; titleSlug: string; timestamp: string }>;
  };
  errors?: Array<{ message: string }>;
};

export type LeetCodeActivity = {
  username: string;
  year: number;
  ranking: number | null;
  accepted: { all: number; easy: number; medium: number; hard: number };
  submissions: { all: number; easy: number; medium: number; hard: number };
  activeDays: number;
  calendar: Record<string, number>;
  recentSubmissions: Array<{ title: string; titleSlug: string; timestamp: string }>;
};

export type PublishedActivity = { publishedAt: string };

type HashnodeResponse = {
  data?: {
    user?: {
      posts?: {
        edges?: Array<{ node: { publishedAt: string } }>;
      };
    } | null;
  };
  errors?: unknown[];
};

function parseCalendar(value: string | undefined) {
  if (!value) return {};
  try {
    const timestamps = JSON.parse(value) as Record<string, number>;
    return Object.fromEntries(
      Object.entries(timestamps).map(([timestamp, count]) => [
        new Date(Number(timestamp) * 1000).toISOString().slice(0, 10),
        count,
      ])
    ) as Record<string, number>;
  } catch {
    return {};
  }
}

export async function getGitHubContributions(username: string) {
  const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: PROFILE_ACTIVITY_REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error("GitHub activity is unavailable.");

  const result = (await response.json()) as GitHubContributionResponse;
  return (result.contributions ?? []).filter((day) =>
    /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isFinite(day.count) && day.count > 0
  );
}

export async function getLeetCodeActivity(): Promise<LeetCodeActivity> {
  const year = new Date().getUTCFullYear();
  const query = `
    query UserActivity($username: String!, $year: Int!, $previousYear: Int!, $limit: Int!) {
      matchedUser(username: $username) {
        username
        profile { ranking }
        submitStats { acSubmissionNum { difficulty count submissions } }
        currentCalendar: userCalendar(year: $year) { totalActiveDays submissionCalendar }
        previousCalendar: userCalendar(year: $previousYear) { submissionCalendar }
      }
      recentAcSubmissionList(username: $username, limit: $limit) { title titleSlug timestamp }
    }
  `;

  const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com/" },
    body: JSON.stringify({
      query,
      variables: { username: "srisrisujal809070", year, previousYear: year - 1, limit: 8 },
    }),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: PROFILE_ACTIVITY_REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error("LeetCode activity is unavailable.");

  const payload = (await response.json()) as LeetCodeResponse;
  const user = payload.data?.matchedUser;
  if (!user || payload.errors?.length) throw new Error("The LeetCode profile could not be loaded.");

  const acceptedCounts = user.submitStats?.acSubmissionNum ?? [];
  const getCount = (difficulty: string, key: "count" | "submissions") =>
    acceptedCounts.find((item) => item.difficulty === difficulty)?.[key] ?? 0;

  return {
    username: user.username,
    year,
    ranking: user.profile?.ranking ?? null,
    accepted: {
      all: getCount("All", "count"),
      easy: getCount("Easy", "count"),
      medium: getCount("Medium", "count"),
      hard: getCount("Hard", "count"),
    },
    submissions: {
      all: getCount("All", "submissions"),
      easy: getCount("Easy", "submissions"),
      medium: getCount("Medium", "submissions"),
      hard: getCount("Hard", "submissions"),
    },
    activeDays: user.currentCalendar?.totalActiveDays ?? 0,
    calendar: {
      ...parseCalendar(user.previousCalendar?.submissionCalendar),
      ...parseCalendar(user.currentCalendar?.submissionCalendar),
    },
    recentSubmissions: payload.data?.recentAcSubmissionList ?? [],
  };
}

export async function getHashnodePublishedActivity(username = "sujal-beingsage") {
  const response = await fetch("https://gql-beta.hashnode.com/", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-hashnode-client": "sujal-portfolio" },
    body: JSON.stringify({
      query: `query PublicProfilePosts($username: String!) {
        user(username: $username) {
          posts(first: 18) { edges { node { publishedAt } } }
        }
      }`,
      variables: { username },
    }),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: PROFILE_ACTIVITY_REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error("Hashnode activity is unavailable.");

  const payload = (await response.json()) as HashnodeResponse;
  if (payload.errors?.length) throw new Error("The Hashnode feed could not be read.");
  return (payload.data?.user?.posts?.edges ?? []).map(({ node }) => ({ publishedAt: node.publishedAt }));
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)));
}

function xmlTag(xml: string, tag: string) {
  const safeTag = tag.replace(":", "\\:");
  const value = xml.match(new RegExp(`<${safeTag}\\b[^>]*>([\\s\\S]*?)<\\/${safeTag}>`, "i"))?.[1];
  return value ? decodeXml(value).trim() : "";
}

export async function getYouTubePublishedActivity(channelId = "UCfWsAnGftCvUSYD50A6mHag") {
  const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`, {
    headers: { Accept: "application/atom+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: PROFILE_ACTIVITY_REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error("YouTube activity is unavailable.");

  const feed = await response.text();
  return [...feed.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)]
    .map(([, entry]) => ({ videoId: xmlTag(entry, "yt:videoId"), publishedAt: xmlTag(entry, "published") }))
    .filter((video) => video.videoId && video.publishedAt);
}
