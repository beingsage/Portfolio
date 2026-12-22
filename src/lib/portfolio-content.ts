import "server-only";
import { getDb } from "@/lib/db";
import { defaultPortfolioContent, type PortfolioContent } from "@/lib/data";

type ContentRecord = { _id: "current"; content: unknown };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeContent(defaultValue: unknown, storedValue: unknown): unknown {
  if (Array.isArray(defaultValue)) {
    if (!Array.isArray(storedValue)) return defaultValue;
    const sample = defaultValue[0];
    return storedValue.map((value) => sample === undefined ? value : mergeContent(sample, value));
  }
  if (isRecord(defaultValue)) {
    if (!isRecord(storedValue)) return defaultValue;
    const result: Record<string, unknown> = {};
    for (const [key, fallback] of Object.entries(defaultValue)) {
      result[key] = key in storedValue ? mergeContent(fallback, storedValue[key]) : fallback;
    }
    return result;
  }
  if (defaultValue === null) return storedValue === null || typeof storedValue === "string" ? storedValue : defaultValue;
  return typeof storedValue === typeof defaultValue ? storedValue : defaultValue;
}

export function normalizePortfolioContent(value: unknown): PortfolioContent {
  return mergeContent(defaultPortfolioContent, value) as PortfolioContent;
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (!process.env.MONGODB_URI) return defaultPortfolioContent;
  try {
    const record = await (await getDb())
      .collection<ContentRecord>("portfolio-content")
      .findOne({ _id: "current" });
    return normalizePortfolioContent(record?.content);
  } catch (error) {
    console.error("Could not load saved portfolio content:", error);
    return defaultPortfolioContent;
  }
}
