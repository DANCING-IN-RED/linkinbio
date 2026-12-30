export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

/** Props that make external links open safely in a new tab. */
export function linkTargetProps(url: string) {
  return isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
