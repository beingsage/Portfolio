import { isIP } from "node:net";
import { randomUUID } from "node:crypto";
import { chromium, type Browser, type BrowserContext, type Page, type Route } from "playwright";
import { SOCIAL_LINKS } from "@/lib/site";

export type BrowserProfile = "GitHub" | "Hashnode" | "LinkedIn" | "LeetCode" | "YouTube";
export type BrowserAction =
  | { type: "click"; x: number; y: number }
  | { type: "scroll"; deltaX: number; deltaY: number }
  | { type: "key"; key: string }
  | { type: "type"; text: string }
  | { type: "back" | "forward" | "reload" }
  | { type: "navigate"; url: string };

type Session = {
  id: string;
  platform: BrowserProfile;
  context: BrowserContext;
  page: Page;
  lastUsed: number;
};

type BrowserState = {
  browser?: Browser;
  sessions: Map<string, Session>;
};

const stateRoot = globalThis as typeof globalThis & { __portfolioProfileBrowser?: BrowserState };
const state: BrowserState = stateRoot.__portfolioProfileBrowser ??
  (stateRoot.__portfolioProfileBrowser = { sessions: new Map<string, Session>() });
const SESSION_TTL_MS = 10 * 60 * 1000;
const MAX_SESSIONS = 2;
const VIEWPORT = { width: 1280, height: 800 };
const SAFE_KEYS = new Set([
  "Enter", "Tab", "Escape", "Backspace", "Delete", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
  "Home", "End", "PageUp", "PageDown", "Space", " ", "Shift", "Control", "Alt", "Meta",
]);

function initialProfileUrl(platform: BrowserProfile) {
  switch (platform) {
    case "GitHub": return SOCIAL_LINKS.github;
    case "Hashnode": return SOCIAL_LINKS.hashnode;
    case "LinkedIn": return SOCIAL_LINKS.linkedin;
    case "LeetCode": return SOCIAL_LINKS.leetcode;
    case "YouTube": return "https://www.youtube.com/@bitsage_yt";
  }
}

function isAllowedNavigation(url: URL) {
  const hostname = url.hostname.toLowerCase();
  if (url.protocol !== "https:") return false;
  return [
    "github.com", "hashnode.com", "leetcode.com", "linkedin.com",
    "youtube.com", "youtu.be",
  ].some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
}

function isProfileDomain(platform: BrowserProfile, hostname: string) {
  const domainByPlatform: Record<BrowserProfile, string> = {
    GitHub: "github.com",
    Hashnode: "hashnode.com",
    LinkedIn: "linkedin.com",
    LeetCode: "leetcode.com",
    YouTube: "youtube.com",
  };
  const normalized = hostname.toLowerCase();
  const domain = domainByPlatform[platform];
  return normalized === domain || normalized.endsWith(`.${domain}`) ||
    (platform === "YouTube" && normalized === "youtu.be");
}

function isPrivateHostname(hostname: string) {
  const normalized = hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (normalized === "localhost" || normalized.endsWith(".localhost") ||
      normalized.endsWith(".local") || normalized.endsWith(".internal")) return true;

  const version = isIP(normalized);
  if (version === 4) {
    const parts = normalized.split(".").map(Number);
    const [first, second] = parts;
    return first === 0 || first === 10 || first === 127 || first >= 224 ||
      (first === 100 && second >= 64 && second <= 127) ||
      (first === 169 && second === 254) ||
      (first === 172 && second >= 16 && second <= 31) ||
      (first === 192 && second === 168);
  }
  if (version === 6) {
    return normalized === "::" || normalized === "::1" || normalized.startsWith("fc") ||
      normalized.startsWith("fd") || /^fe[89ab]/.test(normalized) ||
      normalized.startsWith("::ffff:127.") || normalized.startsWith("::ffff:10.");
  }
  return false;
}

function validateDestination(value: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  return isAllowedNavigation(url) && !isPrivateHostname(url.hostname) ? url : null;
}

async function getBrowser() {
  if (!state.browser || !state.browser.isConnected()) {
    state.browser = await chromium.launch({ headless: true });
  }
  return state.browser;
}

function attachPageHandlers(session: Session, page: Page) {
  page.setDefaultTimeout(10_000);
  page.on("popup", (popup) => {
    const previous = session.page;
    session.page = popup;
    attachPageHandlers(session, popup);
    if (previous !== popup && !previous.isClosed()) void previous.close().catch(() => {});
  });
  page.on("close", () => {
    if (session.page === page) void closeProfileBrowser(session.id);
  });
}

async function expireOldSessions() {
  const now = Date.now();
  await Promise.all([...state.sessions.values()]
    .filter((session) => now - session.lastUsed > SESSION_TTL_MS)
    .map((session) => closeProfileBrowser(session.id)));
}

export async function createProfileBrowser(platform: BrowserProfile, requestedUrl?: string) {
  const target = validateDestination(requestedUrl?.trim() || initialProfileUrl(platform));
  if (!target) throw new Error(`${platform} profile URL is not configured or is not allowed.`);
  if (!isProfileDomain(platform, target.hostname)) {
    throw new Error(`The profile URL must be on ${platform}'s official website.`);
  }
  await expireOldSessions();
  if (state.sessions.size >= MAX_SESSIONS) throw new Error("The local profile browser is busy. Close the other viewer and try again.");

  const browser = await getBrowser();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    locale: "en-US",
    acceptDownloads: false,
  });
  const page = await context.newPage();
  const id = randomUUID();
  const session: Session = { id, platform, context, page, lastUsed: Date.now() };
  state.sessions.set(id, session);
  attachPageHandlers(session, page);

  await context.route("**/*", async (route: Route) => {
    let url: URL;
    try {
      url = new URL(route.request().url());
    } catch {
      await route.abort();
      return;
    }

    if ((url.protocol !== "http:" && url.protocol !== "https:") || isPrivateHostname(url.hostname)) {
      await route.abort();
      return;
    }

    if (route.request().isNavigationRequest() &&
        route.request().frame() === session.page.mainFrame() &&
        !isAllowedNavigation(url)) {
      await route.abort();
      return;
    }

    await route.continue();
  });

  try {
    await page.goto(target.href, { waitUntil: "domcontentloaded", timeout: 30_000 });
  } catch (error) {
    await closeProfileBrowser(id);
    throw new Error(`Could not load ${platform}: ${error instanceof Error ? error.message : "browser navigation failed"}`);
  }

  session.lastUsed = Date.now();
  return { id, platform, url: session.page.url(), viewport: VIEWPORT };
}

export function parseBrowserAction(value: unknown): BrowserAction {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Invalid browser action.");
  }

  const action = value as Record<string, unknown>;
  switch (action.type) {
    case "click":
      if (typeof action.x === "number" && typeof action.y === "number") {
        return { type: "click", x: action.x, y: action.y };
      }
      break;
    case "scroll":
      if (typeof action.deltaX === "number" && typeof action.deltaY === "number") {
        return { type: "scroll", deltaX: action.deltaX, deltaY: action.deltaY };
      }
      break;
    case "key":
      if (typeof action.key === "string") return { type: "key", key: action.key };
      break;
    case "type":
      if (typeof action.text === "string") return { type: "type", text: action.text };
      break;
    case "back":
    case "forward":
    case "reload":
      return { type: action.type };
    case "navigate":
      if (typeof action.url === "string") return { type: "navigate", url: action.url };
      break;
  }
  throw new Error("Invalid browser action.");
}

export function getProfileBrowser(id: string) {
  const session = state.sessions.get(id);
  if (!session || session.page.isClosed()) return null;
  session.lastUsed = Date.now();
  return session;
}

export async function closeProfileBrowser(id: string) {
  const session = state.sessions.get(id);
  if (!session) return;
  state.sessions.delete(id);
  await session.context.close().catch(() => {});
}

export async function actOnProfileBrowser(id: string, action: BrowserAction) {
  const session = getProfileBrowser(id);
  if (!session) throw new Error("Profile browser session expired. Open the profile again.");
  const { page } = session;

  switch (action.type) {
    case "click":
      if (!Number.isFinite(action.x) || !Number.isFinite(action.y) ||
          action.x < 0 || action.y < 0 || action.x > VIEWPORT.width || action.y > VIEWPORT.height) {
        throw new Error("Click position is outside the browser view.");
      }
      await page.mouse.click(action.x, action.y);
      break;
    case "scroll":
      if (!Number.isFinite(action.deltaX) || !Number.isFinite(action.deltaY) ||
          Math.abs(action.deltaX) > 2000 || Math.abs(action.deltaY) > 2000) {
        throw new Error("Invalid scroll distance.");
      }
      await page.mouse.wheel(action.deltaX, action.deltaY);
      break;
    case "key":
      if (!SAFE_KEYS.has(action.key) && !/^[a-zA-Z0-9]$/.test(action.key)) throw new Error("This key is not supported.");
      await page.keyboard.press(action.key);
      break;
    case "type":
      if (typeof action.text !== "string" || action.text.length > 500) throw new Error("Text input is too long.");
      await page.keyboard.type(action.text);
      break;
    case "back":
      await page.goBack({ waitUntil: "domcontentloaded", timeout: 15_000 }).catch(() => null);
      break;
    case "forward":
      await page.goForward({ waitUntil: "domcontentloaded", timeout: 15_000 }).catch(() => null);
      break;
    case "reload":
      await page.reload({ waitUntil: "domcontentloaded", timeout: 20_000 });
      break;
    case "navigate": {
      const destination = validateDestination(action.url);
      if (!destination) throw new Error("Only HTTPS pages from the supported profile platforms can be opened here.");
      await page.goto(destination.href, { waitUntil: "domcontentloaded", timeout: 25_000 });
      break;
    }
  }

  session.lastUsed = Date.now();
  return { url: page.url(), title: await page.title().catch(() => "") };
}
