export const revalidate = 1800;

const GITHUB_API = "https://api.github.com";
const GITHUB_USERNAME = "beingsage";
const PINNED_REPOSITORIES = ["one_ai", "NEURO_RAG", "AI-PRATICE"];
const GITHUB_HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-project-gallery",
};

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

type WorkflowResponse = {
  workflow_runs?: Array<{ name: string; status: string; conclusion: string | null; html_url: string; created_at: string }>;
};

function topicMatches(repository: GitHubRepository, kind: "open-source" | "library") {
  const topics = new Set((repository.topics ?? []).map((topic) => topic.toLowerCase().replace(/[_\s]+/g, "-")));
  return kind === "open-source"
    ? ["open-source", "open-source-contribution", "open-source-contributions", "opensource", "contribution", "contributions"].some((topic) => topics.has(topic))
    : ["library", "libraries"].some((topic) => topics.has(topic));
}

function galleryRepository(repository: GitHubRepository) {
  return {
    id: repository.id,
    name: repository.name,
    url: repository.html_url,
    description: repository.description,
    language: repository.language,
    stars: repository.stargazers_count,
    forks: repository.forks_count,
    updatedAt: repository.updated_at,
    topics: repository.topics ?? [],
  };
}

async function fetchOwnerRepositories() {
  const repositories: GitHubRepository[] = [];
  const signal = AbortSignal.timeout(8000);

  for (let page = 1; page <= 5; page += 1) {
    const response = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100&page=${page}`, {
      headers: GITHUB_HEADERS,
      signal,
      next: { revalidate: 1800 },
    });
    if (!response.ok) throw new Error("GitHub projects are unavailable");

    const pageRepositories = (await response.json()) as GitHubRepository[];
    repositories.push(...pageRepositories);
    if (pageRepositories.length < 100) break;
  }

  return repositories;
}

// CI is optional. A missing or inaccessible workflow must not hide the gallery.
async function latestWorkflow(name: string) {
  try {
    const response = await fetch(`${GITHUB_API}/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}/actions/runs?per_page=1`, {
      headers: GITHUB_HEADERS,
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 1800 },
    });
    if (!response.ok) return null;
    return ((await response.json()) as WorkflowResponse).workflow_runs?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const repositories = await fetchOwnerRepositories();
    const pinned = await Promise.all(PINNED_REPOSITORIES.map(async (name) => {
      const repository = repositories.find((item) => item.name.toLowerCase() === name.toLowerCase());
      if (!repository) return null;

      const run = await latestWorkflow(repository.name);

      return {
        name: repository.name,
        stars: repository.stargazers_count,
        pushedAt: repository.pushed_at,
        homepage: repository.homepage,
        workflow: run ? {
          name: run.name,
          status: run.status,
          conclusion: run.conclusion,
          url: run.html_url,
          createdAt: run.created_at,
        } : null,
      };
    }));

    const pinnedNames = new Set(PINNED_REPOSITORIES.map((name) => name.toLowerCase()));
    const additionalRepositories = repositories.filter((repository) => !pinnedNames.has(repository.name.toLowerCase()));
    const gallery = additionalRepositories
      .filter((repository) => !repository.fork && !repository.archived)
      .map(galleryRepository);
    // Contribution views include owned forks, which are often where personal PR work lives.
    const contributions = additionalRepositories
      .filter((repository) => !repository.archived && topicMatches(repository, "open-source"))
      .map(galleryRepository);
    const libraries = additionalRepositories
      .filter((repository) => !repository.archived && topicMatches(repository, "library"))
      .map(galleryRepository);

    return Response.json({ pinned: pinned.filter(Boolean), gallery, contributions, libraries });
  } catch {
    return Response.json({ error: "GitHub projects could not be reached." }, { status: 502 });
  }
}
