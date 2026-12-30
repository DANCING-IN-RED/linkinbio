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
