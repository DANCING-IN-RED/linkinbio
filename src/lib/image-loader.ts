/**
 * Image loader for the static (GitHub Pages) build.
 *
 * Remote artwork is resized by the CDN that hosts it, so phones download a
 * small file and retina desktops a large one. Local files in /public are
 * served as-is — export them at a sensible size (≈1600px for a cover).
 */
type LoaderProps = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width }: LoaderProps) {
  // Apple Music artwork: …/cover.jpg/1400x1400bb.jpg → …/cover.jpg/{w}x{w}bb.webp
  if (src.startsWith("https://is1-ssl.mzstatic.com/")) {
    const w = Math.min(width, 3000);
    return src.replace(/\/\d+x\d+bb\.(jpg|png|webp)$/, `/${w}x${w}bb.webp`);
  }

  // Komi CDN (Cloudflare image resizing)
  if (src.startsWith("https://cdn.komi.io/photos/")) {
    return src.replace(
      "https://cdn.komi.io/photos/",
      `https://cdn.komi.io/cdn-cgi/image/width=${width},format=auto/photos/`,
    );
  }

  // Local /public files and anything else: as-is. (`w` keeps Next's dev
  // check happy that the loader honours width; static hosts ignore it.)
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
