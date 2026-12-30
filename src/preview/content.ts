import type { StaticImageData } from "next/image";
import { site } from "@/content/site";
import type { Destination } from "@/content/types";
import cover from "./img/the-first-confession.webp";
import duo from "./img/in-red.webp";

/** Same destinations as the live page, regrouped for the new structure. */

export type Release = {
  title: string;
  artist: string;
  date: string;
  cover: StaticImageData;
  coverAlt: string;
  links: Destination[];
};

export type Gathering = { name: string; when: string; where: string; link: Destination };

const items = site.groups.flatMap((g) => g.items);
const urlOf = (id: string) => {
  const item = items.find((i) => i.id === id);
  if (!item || !("url" in item)) throw new Error(`No link for ${id}`);
  return item.url;
};
const release = items.find((i) => i.id === "the-first-confession");
if (!release || !("options" in release)) throw new Error("Release missing");

/** Newest first. Add a release here and it appears in Music. */
export const releases: Release[] = [
  {
    title: "The First Confession",
    artist: "IN RED",
    date: "27 November 2026",
    cover,
    coverAlt:
      "The First Confession cover by Ayfer Kalsın: hand-drawn eyes on fine threads rise from red lips toward a red heart",
    links: release.options,
  },
];

/** Empty = Gatherings is left out of the menu. */
export const gatherings: Gathering[] = [];

export const live = { id: "live-kiku-room", label: "Live at Kiku Room, San Diego", url: urlOf("live-kiku-room") };

export const duoPhoto = duo;
export const duoAlt = site.photo.alt;
export const profiles = site.icons.filter((i) => ["spotify", "soundcloud", "beatport"].includes(i.id));
export const socials = site.icons.filter((i) => i.id !== "email");

export const community = urlOf("community");
export const pressKit = urlOf("press-kit");
export const email = "confess@dancinginred.com";

export type View = "music" | "gatherings" | "in-red";
export const views: View[] = gatherings.length ? ["music", "gatherings", "in-red"] : ["music", "in-red"];
