/** Shapes for the content in site.ts. */

export type IconName = "instagram" | "spotify" | "soundcloud" | "beatport" | "mail";

export type ImageAsset = {
  /** Path in /public. */
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Destination = { id: string; label: string; url: string };

export type IconLink = Destination & { icon: IconName };

export type Item = {
  id: string;
  title: string;
  /** Small second line. */
  detail?: string;
  /** Square image in /public, about 224px. */
  thumb: string;
} & (
  | { url: string }
  /** Tapping the row opens this list instead of leaving the page. */
  | { options: Destination[] }
);

export type AnalyticsConfig =
  | { provider: "none" }
  | { provider: "plausible"; domain: string; scriptSrc?: string }
  | { provider: "umami"; websiteId: string; scriptSrc: string };

export type SiteConfig = {
  name: string;
  /** Browser tab and social preview title. */
  title: string;
  description: string;
  /** Address of the live page. */
  url: string;
  /** Image shown when the link is shared. */
  shareImage: ImageAsset;
  theme: { background: string; ink: string };
  photo: ImageAsset;
  logo: ImageAsset;
  icons: IconLink[];
  groups: { title: string; items: Item[] }[];
  analytics: AnalyticsConfig;
};
