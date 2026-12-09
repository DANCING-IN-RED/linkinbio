import { site } from "@/content/site";
import { BrandHeader } from "@/components/BrandHeader";
import { FeaturedRelease, ReleaseArtwork } from "@/components/FeaturedRelease";
import { EventsSection } from "@/components/EventsSection";
import { CommunitySection } from "@/components/CommunitySection";
import { EditorialLinkList } from "@/components/EditorialLinkList";
import { Footer } from "@/components/Footer";

/*
 * Mobile: header → artwork (full width) → everything else, one column.
 * Desktop: the artwork holds the left of the screen while the right column
 * (header, release, community, links) scrolls beside it.
 */
export default function Page() {
  const { sections } = site;
  return (
    <>
      <main
        id="top"
        className="mx-auto max-w-[36rem] lg:grid lg:max-w-[78rem] lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-x-16 lg:px-12 lg:[grid-template-areas:'art_head'_'art_body'] xl:gap-x-24"
      >
        <BrandHeader className="lg:[grid-area:head]" />
        <ReleaseArtwork
          release={site.release}
          className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:[grid-area:art]"
        />
        <div className="lg:[grid-area:body]">
          <FeaturedRelease release={site.release} kicker={sections.release.kicker} />
          <EventsSection events={site.events} title={sections.gatherings.title} />
          <CommunitySection community={site.community} {...sections.community} />
          <EditorialLinkList links={site.links} />
          <Footer copyright={site.footer.copyright} />
        </div>
      </main>
      <JsonLd />
    </>
  );
}

/** Structured data for the label and its current release. */
function JsonLd() {
  const { release } = site;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: site.name, url: site.url, sameAs: site.profiles },
      {
        "@type": "MusicRecording",
        name: release.title,
        byArtist: { "@type": "MusicGroup", name: release.artist },
        recordLabel: { "@type": "Organization", name: release.label },
        datePublished: release.releaseDate,
        image: release.artwork.src,
        url: release.primary.url ?? undefined,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
