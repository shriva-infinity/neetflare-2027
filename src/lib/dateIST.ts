import { INDIA_TIMEZONE } from "@/lib/utils";

/**
 * Returns YYYY-MM-DD for a given Date in Asia/Kolkata (IST).
 */
export function toISTDateKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: INDIA_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2027";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function getTodayISTKey(): string {
  return toISTDateKey(new Date());
}

/**
 * Pure calendar-day addition on a YYYY-MM-DD key (avoids local browser timezone drift).
 */
export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  const yy = utc.getUTCFullYear();
  const mm = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function getTomorrowISTKey(): string {
  return addDaysToDateKey(getTodayISTKey(), 1);
}

export function getCurrentWeekRangeIST(): { start: string; end: string } {
  const today = getTodayISTKey();
  const [y, m, d] = today.split("-").map(Number);
  const dayOfWeek = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
  const offsetToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const start = addDaysToDateKey(today, offsetToMonday);
  const end = addDaysToDateKey(start, 6);
  return { start, end };
}

export function getCurrentMonthRangeIST(): { start: string; end: string } {
  const today = getTodayISTKey();
  const [y, m] = today.split("-").map(Number);
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const mm = String(m).padStart(2, "0");
  return {
    start: `${y}-${mm}-01`,
    end: `${y}-${mm}-${String(lastDay).padStart(2, "0")}`,
  };
}

export function formatISTDateKeyReadable(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: INDIA_TIMEZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(utc);
}
