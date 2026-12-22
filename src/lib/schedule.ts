export const workZone = "Asia/Kolkata";
export const workHours = "Mon–Fri · 9 AM–6 PM IST";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: workZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function workStatus(date: Date) {
  const parts = Object.fromEntries(clock.formatToParts(date).map(part => [part.type, part.value]));
  const businessDay = parts.weekday !== "Sat" && parts.weekday !== "Sun";
  return {
    working: businessDay && Number(parts.hour) >= 9 && Number(parts.hour) < 18,
    time: parts.hour + ":" + parts.minute,
  };
}
