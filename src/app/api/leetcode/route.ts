export const dynamic = "force-dynamic";

const LEETCODE_USERNAME = "srisrisujal809070";
const LEETCODE_QUERY = `
  query UserActivity($username: String!, $year: Int!, $previousYear: Int!, $limit: Int!) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStats { acSubmissionNum { difficulty count submissions } }
      currentCalendar: userCalendar(year: $year) { totalActiveDays submissionCalendar }
      previousCalendar: userCalendar(year: $previousYear) { submissionCalendar }
    }
    recentAcSubmissionList(username: $username, limit: $limit) {
      title
      titleSlug
      timestamp
    }
  }
`;

type LeetCodePayload = {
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

export async function GET() {
  const year = new Date().getUTCFullYear();

  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com/",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: LEETCODE_USERNAME, year, previousYear: year - 1, limit: 8 },
      }),
      cache: "no-store",
    });

    if (!response.ok) return Response.json({ error: "LeetCode activity is unavailable." }, { status: 502 });

    const payload = (await response.json()) as LeetCodePayload;
    const user = payload.data?.matchedUser;
    if (!user || payload.errors?.length) {
      return Response.json({ error: "The LeetCode profile could not be loaded." }, { status: 502 });
    }

    const acceptedCounts = user.submitStats?.acSubmissionNum ?? [];
    const getCount = (difficulty: string, key: "count" | "submissions") =>
      acceptedCounts.find((item) => item.difficulty === difficulty)?.[key] ?? 0;

    return Response.json({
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
    }, { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" } });
  } catch {
    return Response.json({ error: "LeetCode activity could not be reached." }, { status: 502 });
  }
}