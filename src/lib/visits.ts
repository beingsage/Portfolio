export type Visit = {
  at: string;
  device: string;
  model: string;
  browser: string;
  os: string;
  language: string;
  timezone: string;
  country: string;
  screen: string;
  viewport: string;
  touch: boolean;
  theme: string;
  source: string;
};

export type VisitSummary = {
  visits: Visit[];
  devices: { _id: string; count: number }[];
  total: number;
  page: number;
  pages: number;
};

export function referrerHost(value: unknown) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    if (/^https?:$/.test(url.protocol) && !/^[0-9.]+$|^\[/.test(url.hostname)) {
      return url.hostname.slice(0, 120);
    }
  } catch {
    // Empty or malformed referrers are treated as direct visits.
  }
  return "";
}

function dimensions(input: unknown) {
  if (!Array.isArray(input) || input.length !== 2 ||
      !input.every(n => Number.isInteger(n) && n > 0 && n <= 32768)) return "";
  // Round display dimensions to avoid retaining exact window sizes.
  return input.map(n => Math.ceil(n / 50) * 50).join(" × ");
}

export function visitDetails(data: Record<string, unknown>) {
  return {
    language: typeof data.language === "string" && /^[a-zA-Z0-9-]{2,24}$/.test(data.language) ? data.language : "",
    timezone: typeof data.timezone === "string" && /^[a-zA-Z0-9_+/-]{1,50}$/.test(data.timezone) ? data.timezone : "",
    source: referrerHost(data.source),
    screen: dimensions(data.screen),
    viewport: dimensions(data.viewport),
    touch: data.touch === true,
    theme: data.theme === "dark" ? "dark" : "light",
  };
}
