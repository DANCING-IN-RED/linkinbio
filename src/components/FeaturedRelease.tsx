import Image from "next/image";
import type { Release } from "@/content/types";
import { trackAttrs } from "@/lib/analytics";
import { assetSrc, formatDotted, linkTargetProps } from "@/lib/format";
import { Arrow } from "./Arrow";

/**
 * The cover, shown on a ground of its own colour so it reads as the work
 * itself rather than a thumbnail. Never cropped: rendered at its own ratio.
 */
export function ReleaseArtwork({ release, className = "" }: { release: Release; className?: string }) {
  const { artwork } = release;
  return (
    <figure className={className}>
      <div
        className="relative w-full lg:w-[min(100%,calc(100dvh-9rem))]"
        style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}
      >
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
      <figcaption className="gutter mt-3 flex items-baseline justify-between gap-4 text-small text-muted lg:w-[min(100%,calc(100dvh-9rem))] lg:px-0">
        <span>{release.artworkCredit}</span>
        <span className="tabular-nums">{release.details.join(" · ")}</span>
      </figcaption>
    </figure>
  );
}

/** Title, artist and where to listen. */
export function FeaturedRelease({ release, kicker }: { release: Release; kicker: string }) {
  const primaryUrl = release.primary.url;
  const others = release.platforms.filter((p) => p.url);
  const isOut = release.status === "out-now";

  return (
    <section aria-labelledby="release-title" className="gutter pt-8 lg:pt-0">
      <p className="text-small text-muted">
        {kicker}
        {isOut ? null : <> · Out {formatDotted(release.releaseDate)}</>}
      </p>
      <h2 id="release-title" className="mt-1.5 text-title font-medium tracking-[-0.025em] text-balance">
        {release.title}
      </h2>
      <p className="mt-2 text-body">{release.artist}</p>

      {primaryUrl ? (
        <a
          href={primaryUrl}
          {...linkTargetProps(primaryUrl)}
          {...trackAttrs("release", release.primary.id)}
          className="group mt-7 flex min-h-14 items-center justify-between bg-ink px-5 text-bg transition-opacity duration-300 hover:opacity-90"
        >
          <span className="font-medium">{isOut ? "Listen now" : "Pre-save"}</span>
          <span className="flex items-center gap-2 text-small">
            {release.primary.label}
            <Arrow direction="ne" className="arrow-ne" />
          </span>
        </a>
      ) : null}

      {others.length ? (
        <p className="mt-3.5 text-small leading-8 text-muted">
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
