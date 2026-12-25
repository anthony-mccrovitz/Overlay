import type { CustomerFeed } from "@/lib/feed";

// The site used to assume picks were always flowing, so when the pipeline
// stopped it kept selling "today's picks". Derive the state from the ledger
// instead: it switches to paused, and back, with no manual flag to forget.
const PAUSE_AFTER_DAYS = 14;

/** Date (YYYY-MM-DD) of the newest card pick, posted or settled. */
export function lastPickDate(feed: CustomerFeed | null): string | null {
  if (!feed) return null;
  if (Object.values(feed.picks).some((p) => p.length > 0)) return feed.date;
  return feed.recent_picks[0]?.date ?? null;
}

export function picksPaused(feed: CustomerFeed | null): boolean {
  const last = lastPickDate(feed);
  if (!last) return true;
  return Date.now() - new Date(`${last}T00:00:00Z`).getTime() > PAUSE_AFTER_DAYS * 86400000;
}

/** "2026-08-02" → "August 2, 2026" */
export function longDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });
}
