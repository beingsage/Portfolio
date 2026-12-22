import { SOCIAL_LINKS } from "@/lib/site";

export const revalidate = 1800;

const YOUTUBE_CHANNEL_ID = "UCfWsAnGftCvUSYD50A6mHag";
const YOUTUBE_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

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

async function hashnodePosts() {
  const response = await fetch("https://gql-beta.hashnode.com/", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-hashnode-client": "sujal-portfolio" },
    body: JSON.stringify({
      query: `query PublicProfilePosts($username: String!) {
        user(username: $username) {
          username
          name
          posts(first: 18) {
            edges { node { id title brief url publishedAt coverImage { url } tags { name } } }
          }
        }
      }`,
      variables: { username: "sujal-beingsage" },
    }),
    signal: AbortSignal.timeout(7000),
    next: { revalidate: 1800 },
  });
  if (!response.ok) throw new Error("Hashnode is unavailable");
  const result = await response.json() as {
    data?: { user?: { posts?: { edges?: Array<{ node: { id: string; title: string; brief?: string | null; url: string; publishedAt: string; coverImage?: { url?: string | null } | null; tags?: Array<{ name: string }> } }> } } };
    errors?: unknown[];
  };
  if (result.errors?.length) throw new Error("Hashnode feed could not be read");
  return (result.data?.user?.posts?.edges ?? []).map(({ node }) => ({
    id: node.id,
    title: node.title,
    description: node.brief ?? "",
    url: node.url,
    publishedAt: node.publishedAt,
    image: node.coverImage?.url ?? null,
    tags: (node.tags ?? []).map((tag) => tag.name),
  }));
}

async function youtubeVideos() {
  const response = await fetch(YOUTUBE_FEED_URL, {
    headers: { Accept: "application/atom+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(7000),
    next: { revalidate: 1800 },
  });
  if (!response.ok) throw new Error("YouTube is unavailable");
  const feed = await response.text();
  return [...feed.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)].map(([, entry]) => {
    const videoId = xmlTag(entry, "yt:videoId");
    const title = xmlTag(entry, "title");
    return {
      id: videoId,
      title,
      description: xmlTag(entry, "media:description"),
      url: `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
      publishedAt: xmlTag(entry, "published"),
      image: `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
    };
  }).filter((video) => video.id && video.title);
}

export async function GET(request: Request) {
  const source = new URL(request.url).searchParams.get("source");
  if (source !== "blogs" && source !== "videos") {
    return Response.json({ error: "Choose blogs or videos." }, { status: 400 });
  }
  try {
    const items = source === "blogs" ? await hashnodePosts() : await youtubeVideos();
    return Response.json({ source, items, profileUrl: source === "blogs" ? SOCIAL_LINKS.hashnode : "https://www.youtube.com/@bitsage_yt" });
  } catch {
    return Response.json({ source, items: [], unavailable: true, profileUrl: source === "blogs" ? SOCIAL_LINKS.hashnode : "https://www.youtube.com/@bitsage_yt" }, { status: 502 });
  }
}
