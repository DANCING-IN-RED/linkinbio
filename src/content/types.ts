import type { StaticImageData } from "next/image";

/** Shapes for the content in site.ts. */

export type Service = "instagram" | "spotify" | "appleMusic" | "youtubeMusic" | "soundcloud" | "beatport";

/** Real addresses only. Leave a service out and it is not shown. */
export type Links = Partial<Record<Service, string>>;

export type Picture = { image: StaticImageData; alt: string };

export type Release = {
  title: string;
  /** The official credit, as on the stores. */
  artist: string;
  /** Year-month-day, e.g. "2026-11-27". */
  date: string;
  /** Label catalogue number, shown in Music. */
  catalogue?: string;
  /** The tracks of an EP, or the compilation a track is on. */
  note?: string;
  cover: Picture;
  links: Links;
  /** "music" = released by DANCING IN RED. "discography" = by IN RED, on any label. */
  showIn: ("music" | "discography")[];
};

/** A gathering or a tour date. It leaves the page by itself the day after. */
export type Event = {
  /** Name of the night. Optional for a tour date; the venue is shown instead. */
  name?: string;
  /** Year-month-day, e.g. "2027-02-14". */
  date: string;
  venue: string;
  /** e.g. "San Diego, USA" */
  city: string;
  /** e.g. { label: "Tickets", url: "https://…" } */
  link?: { label: string; url: string };
};

export type Artist = { name: string; photo?: Picture; links: Links };

export type MenuItem =
  | "music"
  | "gatherings"
  | "innerCircle"
  | "contact"
  | "about"
  | "discography"
  | "tourDates"
  | "bookings"
  | "pressKit";

export type AnalyticsConfig =
  | { provider: "none" }
  | { provider: "plausible"; domain: string; scriptSrc?: string }
  | { provider: "umami"; websiteId: string; scriptSrc: string };

export type SiteConfig = {
  name: string;
  description: string;
  /** Address of the live page. */
  url: string;
  menu: Record<MenuItem, boolean>;
  featured: { label: string; url: string } | null;
  innerCircle: string;
  email: string;
  bookings: { email: string; subject: string };
  pressKit: string;
  socials: Links;
  releases: Release[];
  gatherings: Event[];
  tourDates: Event[];
  about: {
    photo: Picture;
    biography: string[];
    links: Links;
    live?: { label: string; url: string };
    artists: Artist[];
  };
  analytics: AnalyticsConfig;
};
