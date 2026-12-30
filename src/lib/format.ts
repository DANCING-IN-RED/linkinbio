export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

/** Props that make external links open safely in a new tab. */
export function linkTargetProps(url: string) {
  return isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** "2026-11-27" → "27 November 2026" */
export function longDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "2027-02-14" → "14 Feb" */
export function shortDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}
