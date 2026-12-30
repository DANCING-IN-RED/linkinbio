import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: `npm run build` writes plain HTML/CSS/JS
 * to /out. There is no server, so:
 *  - Cache Components / Partial Prefetching are off (not supported with export)
 *  - images use a custom loader (src/lib/image-loader.ts) that asks the
 *    remote image CDNs for the right size instead of Next's optimiser.
 *
 * NEXT_PUBLIC_BASE_PATH sets the sub-path the site is served from, e.g.
 *   /linkinbio   → dancing-in-red.github.io/linkinbio now,
 *                  dancinginred.com/linkinbio once the domain points at GitHub
 * Leave it empty for a root domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  devIndicators: false,
  // Design previews (page.preview.tsx) exist only in `npm run dev`; the
  // published build never contains them.
  pageExtensions:
    process.env.NODE_ENV === "development" ? ["preview.tsx", "tsx", "ts"] : ["tsx", "ts"],
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
