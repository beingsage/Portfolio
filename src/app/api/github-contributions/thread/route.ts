export const revalidate = 600;

const GITHUB_API = "https://api.github.com";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-open-source-gallery",
};

type GitHubUser = { login: string };
type GitHubComment = {
  id: number;
  user: GitHubUser | null;
  body: string | null;
  created_at: string;
  html_url: string;
  path?: string;
  line?: number | null;
  state?: string;
};
type GitHubReview = {
  id: number;
  user: GitHubUser | null;
  body: string | null;
  submitted_at: string;
  html_url: string;
  state: string;
};
type GitHubPull = {
  number: number;
  title: string;
  html_url: string;
  body: string | null;
  state: string;
  merged_at: string | null;
  created_at: string;
  updated_at: string;
  additions: number;
  deletions: number;
  changed_files: number;
  commits: number;
  user: GitHubUser | null;
};

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(8000),
    next: { revalidate },
  });
  if (!response.ok) throw new Error("GitHub thread is unavailable");
  return (await response.json()) as T;
}

async function getAllPages<T>(url: string): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page += 1) {
    const search = new URLSearchParams({ per_page: "100", page: String(page) });
    const result = await getJson<T[]>(`${url}?${search}`);
    items.push(...result);
    if (result.length < 100) return items;
  }
}

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams;
  const repository = search.get("repo") ?? "";
  const number = Number(search.get("number"));
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository) || !Number.isSafeInteger(number) || number < 1) {
    return Response.json({ error: "A valid repository and pull request number are required." }, { status: 400 });
  }

  try {
    const pullUrl = `${GITHUB_API}/repos/${repository}/pulls/${number}`;
    const [pull, issueComments, reviews, reviewComments] = await Promise.all([
      getJson<GitHubPull>(pullUrl),
      getAllPages<GitHubComment>(`${GITHUB_API}/repos/${repository}/issues/${number}/comments`),
      getAllPages<GitHubReview>(`${GITHUB_API}/repos/${repository}/pulls/${number}/reviews`),
      getAllPages<GitHubComment>(`${GITHUB_API}/repos/${repository}/pulls/${number}/comments`),
    ]);
    const comments = [
      ...issueComments.map((comment) => ({ kind: "comment", id: comment.id, author: comment.user?.login ?? "unknown", body: comment.body ?? "", date: comment.created_at, url: comment.html_url })),
      ...reviews.map((review) => ({ kind: "review", id: review.id, author: review.user?.login ?? "unknown", body: review.body ?? "", date: review.submitted_at, url: review.html_url, state: review.state })),
      ...reviewComments.map((comment) => ({ kind: "inline review", id: comment.id, author: comment.user?.login ?? "unknown", body: comment.body ?? "", date: comment.created_at, url: comment.html_url, path: comment.path, line: comment.line })),
    ].sort((first, second) => Date.parse(first.date) - Date.parse(second.date));
    return Response.json({
      pull: {
        number: pull.number,
        title: pull.title,
        url: pull.html_url,
        body: pull.body ?? "",
        state: pull.state,
        mergedAt: pull.merged_at,
        createdAt: pull.created_at,
        updatedAt: pull.updated_at,
        additions: pull.additions,
        deletions: pull.deletions,
        changedFiles: pull.changed_files,
        commits: pull.commits,
        author: pull.user?.login ?? "unknown",
      },
      comments,
    });
  } catch {
    return Response.json({ error: "Could not load the full pull request thread. GitHub may be rate limiting requests." }, { status: 502 });
  }
}
