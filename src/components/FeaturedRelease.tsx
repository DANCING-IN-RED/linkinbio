import Image from "next/image";
import type { Release } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { assetSrc, formatDotted, linkTargetProps } from "@/lib/format";
import { Arrow } from "./Arrow";

/*
 * On phones the cover sits on the text margin and is sized so that the
 * title and "Listen now" still fit on the first screen (22.5rem ≈ header +
 * credit + title + button), even in Instagram's in-app browser. On wide
 * screens it holds the left half at up to the viewport height.
 */
const COVER_WIDTH =
  "mx-[var(--gutter)] w-[min(100%-2*var(--gutter),100svh-22.5rem)] min-w-[16rem] lg:mx-0 lg:w-[min(100%,100dvh-9rem)] lg:min-w-0";

/**
 * The cover, shown on a ground of its own colour so it reads as the work
 * itself rather than a thumbnail. Never cropped: rendered at its own ratio.
 */
export function ReleaseArtwork({ release, className = "" }: { release: Release; className?: string }) {
  const { artwork } = release;
  return (
    <figure className={className}>
      <div className={`relative ${COVER_WIDTH}`} style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}>
        <Image
          src={assetSrc(artwork.src)}
          alt={artwork.alt}
          fill
          sizes="(min-width: 1024px) 46rem, (min-width: 576px) 36rem, 100vw"
          quality={90}
          loading="eager"
          fetchPriority="high"
          preload
          className="surface object-contain"
        />
      </div>
      <figcaption className={`mt-2.5 text-small text-muted ${COVER_WIDTH}`}>
        {release.artworkCredit}
      </figcaption>
    </figure>
  );
}

/** Title, artist and where to listen. */
export function FeaturedRelease({ release }: { release: Release }) {
  const primaryUrl = release.primary.url;
  const others = release.platforms.filter((p) => p.url);
  const isOut = release.status === "out-now";
  const details = isOut ? release.details : [`Out ${formatDotted(release.releaseDate)}`, ...release.details];

  return (
    <section aria-labelledby="release-title" className="gutter pt-5 lg:pt-0">
      <h2 id="release-title" className="text-title font-semibold uppercase text-balance [font-stretch:75%]">
        {release.title}
      </h2>
      <p className="mt-2.5 text-body">
        {release.artist}
        {details.length ? <span className="text-muted"> · {details.join(" · ")}</span> : null}
      </p>

      {primaryUrl ? (
        <a
          href={primaryUrl}
          {...linkTargetProps(primaryUrl)}
          {...trackAttrs("release", release.primary.id)}
          className="group mt-4 flex min-h-14 items-center justify-between bg-ink px-5 text-bg transition-opacity duration-300 hover:opacity-90"
        >
          <span className="font-medium">{isOut ? "Listen now" : "Pre-save"}</span>
          <span className="flex items-center gap-2 text-small">
            {release.primary.label}
            <Arrow direction="ne" className="arrow-ne" />
          </span>
        </a>
      ) : null}

      {others.length ? (
        <p className="mt-3 text-small leading-8 text-muted">
          Also on{" "}
          {others.map((p, i) => (
            <span key={p.id}>
              <a
                href={p.url!}
                {...linkTargetProps(p.url!)}
                {...trackAttrs("release", p.id)}
                className="u-rest inline-block py-1 text-ink"
              >
                {p.label}
              </a>
              {i < others.length - 2 ? ", " : i === others.length - 2 ? " and " : ""}
            </span>
          ))}
        </p>
      ) : null}
    </section>
  );
}
