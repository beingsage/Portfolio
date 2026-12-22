export const revalidate = 900;

const GITHUB_API = "https://api.github.com";
const GITHUB_USERNAME = "beingsage";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-open-source-gallery",
};

type GitHubIssue = {
  id: number;
  number: number;
  title: string;
  html_url: string;
  body: string | null;
  state: "open" | "closed";
  comments: number;
  created_at: string;
  updated_at: string;
  repository_url: string;
  labels: Array<{ name: string }>;
  pull_request?: { url: string };
};

export async function GET() {
  const search = new URLSearchParams({
    q: `author:${GITHUB_USERNAME} is:pr`,
    sort: "updated",
    order: "desc",
    per_page: "50",
  });
  try {
    const response = await fetch(`${GITHUB_API}/search/issues?${search}`, {
      headers,
      signal: AbortSignal.timeout(8000),
      next: { revalidate },
    });
    if (!response.ok) throw new Error("GitHub contributions are unavailable");
    const result = (await response.json()) as { items: GitHubIssue[] };
    const items = (result.items ?? []).filter((item) => item.pull_request).map((item) => ({
      id: item.id,
      number: item.number,
      title: item.title,
      url: item.html_url,
      body: item.body ?? "",
      state: item.state,
      comments: item.comments,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
      repository: item.repository_url.replace(`${GITHUB_API}/repos/`, ""),
      labels: item.labels.map((label) => label.name),
    }));
    return Response.json({ items });
  } catch {
    return Response.json({ error: "GitHub contribution threads could not be reached." }, { status: 502 });
  }
}
