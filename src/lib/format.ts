const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Parses "YYYY-MM-DD" as a calendar date, independent of time zone. */
export function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return {
    year: y,
    day: String(d).padStart(2, "0"),
    month: MONTHS[m - 1],
    monthNumber: String(m).padStart(2, "0"),
    weekday: WEEKDAYS[date.getUTCDay()],
  };
}

/** "2026-11-27" → "27.11.2026" */
export function formatDotted(iso: string) {
  const p = parseDate(iso);
  return `${p.day}.${p.monthNumber}.${p.year}`;
}

/**
 * Prefixes local /public paths with the base path (e.g. "/linkinbio") so images
 * keep working when the page is served from a sub-path. Remote URLs pass through.
 */
export function assetSrc(src: string) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
}

export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

/** Props that make external links open safely in a new tab. */
export function linkTargetProps(url: string) {
  return isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
