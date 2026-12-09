/**
 * Content model for the DANCING IN RED link page.
 * Every value shown on the page comes from `site.ts`, typed by these shapes.
 * Keep this file free of real content so a CMS can map onto it later.
 */

/** A destination the page can link to. Set `url: null` to keep it hidden. */
export type Destination = {
  /** Stable id, also used as the analytics label. */
  id: string;
  label: string;
  /** null = not configured yet. Nothing with a null url is rendered. */
  url: string | null;
};

export type Platform =
  | "spotify"
  | "apple-music"
  | "youtube-music"
  | "beatport"
  | "soundcloud"
  | "bandcamp"
  | "tidal"
  | "deezer";

export type StreamingLink = Destination & { platform: Platform };

export type ImageAsset = {
  /** Path in /public (preferred) or an allowed remote URL (see next.config.ts). */
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Release = {
  title: string;
  artist: string;
  /** ISO date, e.g. "2026-11-27". */
  releaseDate: string;
  /** "out-now" shows LISTEN NOW. "upcoming" shows PRE-SAVE instead. */
  status: "out-now" | "upcoming";
  label: string;
  /** Short factual details shown beside the credit, e.g. ["Single", "7:31"]. */
  details: string[];
  artwork: ImageAsset;
  /** Artwork credit, e.g. "Artwork by Ayfer Kalsın". null hides it. */
  artworkCredit: string | null;
  /** The LISTEN NOW destination. Use a smart link here if you have one. */
  primary: Destination;
  /** Shown after "Also on". Entries with url null are hidden. */
  platforms: StreamingLink[];
};

export type GatheringEvent = {
  id: string;
  name: string;
  /** ISO date, e.g. "2027-02-14". */
  date: string;
  /** Optional display time, e.g. "23:00 — late". */
  time?: string;
  city: string;
  venue?: string;
  image?: ImageAsset;
  cta: {
    label: "RSVP" | "Tickets" | "Waitlist" | "Details" | (string & {});
    url: string;
  };
  /** e.g. "Sold out", "Last tickets". Keep it factual. */
  note?: string;
};

export type CommunitySignup = {
  /** Where the invitation lives. */
  provider: "whatsapp" | "laylo" | "mailing-list" | "other";
  url: string | null;
  /** Shown under the button, e.g. "Private community on WhatsApp". */
  note: string | null;
};

export type LinkItem = Destination & {
  /** Secondary text, e.g. the handle or address. */
  detail?: string;
  /** Hide without deleting. */
  visible?: boolean;
};

export type AnalyticsConfig =
  | { provider: "none" }
  | { provider: "plausible"; domain: string; scriptSrc?: string }
  | { provider: "umami"; websiteId: string; scriptSrc: string };

export type SiteConfig = {
  name: string;
  /** Canonical URL of the deployed page, used for metadata. */
  url: string;
  description: string;
  tagline: string;
  /** Official logo. When set it replaces the typeset name in the header. */
  logo: ImageAsset | null;
  /** The hand-drawn mark shown at the top. null hides it. */
  mark: ImageAsset | null;
  theme: {
    /** Page ground. */
    background: string;
    /** Text and rules. */
    ink: string;
  };
  sections: {
    gatherings: { title: string };
    community: {
      title: string;
      /** One short line under the title. null = none. */
      line: string | null;
      cta: string;
    };
  };
  release: Release;
  events: GatheringEvent[];
  community: CommunitySignup;
  /**
   * The artist's own profiles, shown together as one row at the top of the
   * link list ("IN RED — Spotify, SoundCloud, Beatport").
   */
  artist: { name: string; links: Destination[] };
  /** The link list. Order here = order on the page. */
  links: LinkItem[];
  /** Profiles used for structured data (sameAs). Not rendered separately. */
  profiles: string[];
  footer: { copyright: string };
  analytics: AnalyticsConfig;
};
