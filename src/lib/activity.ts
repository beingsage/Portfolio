export type Activity = {
  date: string;
  focus: string;
  hours: number;
  capacity: number;
};

export const MAP_WEEKS = 26;
export const MAX_FOCUS_LENGTH = 240;

const indiaDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
});

export function todayInIndia(now = new Date()) {
  const parts = Object.fromEntries(indiaDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function isActivityDate(value: unknown, today: string): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < "0001-01-01" || value > today) return false;
  const day = new Date(value);
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

// Date keys are Indian calendar days. Do arithmetic at UTC midnight so the
// visitor's timezone and daylight saving transitions never move a tile.
export function shiftDay(date: string, offset: number) {
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() + offset);
  return day.getUTCFullYear() < 1 ? "0001-01-01" : day.toISOString().slice(0, 10);
}

export function mapStart(end: string) {
  const daysSinceMonday = (new Date(end).getUTCDay() + 6) % 7;
  return shiftDay(end, -(MAP_WEEKS - 1) * 7 - daysSinceMonday);
}

function validHours(hours: unknown): hours is number {
  return typeof hours === "number" && hours >= 0 && hours <= 24 && Number.isInteger(hours * 4);
}

export function parseActivity(input: unknown, today: string): Activity | null {
  if (!input || typeof input !== "object") return null;
  const { date, focus, hours, capacity } = input as Partial<Activity>;
  if (
    !isActivityDate(date, today) ||
    typeof focus !== "string" || !focus.trim() || focus.length > MAX_FOCUS_LENGTH ||
    !validHours(hours) || !validHours(capacity)
  ) return null;
  return { date, focus: focus.trim(), hours, capacity };
}

export function usedCapacity({ hours, capacity }: Pick<Activity, "hours" | "capacity">) {
  if (capacity === 0) return hours > 0 ? 100 : 0;
  return Math.min(100, Math.round(100 * hours / capacity));
}
