import type { StaticImageData } from "next/image";

/** Shapes for the content in site.ts. */

export type IconName = "instagram" | "spotify" | "soundcloud" | "beatport";

export type Destination = { id: string; label: string; url: string };

export type Picture = { image: StaticImageData; alt: string };

export type Release = {
  title: string;
  artist: string;
  /** Shown as written, e.g. "27 November 2026". */
  date: string;
  cover: Picture;
  links: Destination[];
};

export type Gathering = {
  name: string;
  /** Shown as written, e.g. "14 February 2027, 22:00". */
  when: string;
  where: string;
  /** e.g. { id: "tickets-002", label: "Tickets", url: "https://…" } */
  link: Destination;
};

export type AnalyticsConfig =
  | { provider: "none" }
  | { provider: "plausible"; domain: string; scriptSrc?: string }
  | { provider: "umami"; websiteId: string; scriptSrc: string };

export type SiteConfig = {
  name: string;
  description: string;
  /** Address of the live page. */
  url: string;
  releases: Release[];
  gatherings: Gathering[];
  innerCircle: string;
  inRed: { members: string; photo: Picture; links: Destination[] };
  pressKit: string;
  email: string;
  socials: (Destination & { icon: IconName })[];
  analytics: AnalyticsConfig;
};
