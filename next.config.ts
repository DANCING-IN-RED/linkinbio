import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: `npm run build` writes plain HTML/CSS/JS
 * to /out. There is no server, so:
 *  - Cache Components / Partial Prefetching are off (not supported with export)
 *  - images use a custom loader (src/lib/image-loader.ts) that asks the
 *    remote image CDNs for the right size instead of Next's optimiser.
 *
 * NEXT_PUBLIC_BASE_PATH sets the sub-path the site is served from, e.g.
 *   /dancing-in-red-links   (GitHub project page: <user>.github.io/dancing-in-red-links)
 *   /links                  (later: dancinginred.com/links)
 * Leave it empty for a root domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  devIndicators: false,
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
