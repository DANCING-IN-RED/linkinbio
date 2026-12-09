import type { SiteConfig } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  DANCING IN RED — link page content
 *  Edit this file to change anything shown on the page. See README.md.
 *
 *  Sources (checked 8 Dec 2026):
 *   - dancinginred.komi.io and its /music/the-first-confession page
 *   - Apple Music release page (date, credits, artwork)
 *   - instagram.com/dancinginredofficial
 *
 *  Rule: never put a guessed URL here. Unknown → url: null (hidden).
 *  Items marked TODO need a decision or an asset from the team.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site: SiteConfig = {
  name: "DANCING IN RED",
  // Where this page will live. Used for canonical + social previews.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dancinginred.com/links",
  description:
    "DANCING IN RED — independent record label, music and gatherings. Home of IN RED.",
  tagline: "Independent record label / Music / Gatherings",

  // TODO(asset): official DANCING IN RED logo. Put it in /public/brand/ and
  // set it here; it replaces the typeset name in the header.
  // logo: { src: "/brand/dancing-in-red-logo.svg", width: 1200, height: 300, alt: "DANCING IN RED" },
  logo: null,

  // The hand-drawn "R" mark with an eye, as used on the current Komi page.
  // TODO(confirm): is this the DANCING IN RED mark or the IN RED mark?
  // TODO(asset): drop the original file at public/brand/mark.png. Until that
  // file exists the header simply leaves the mark out. (Must be local: Komi
  // blocks its images on other sites.) Update width/height if they differ.
  mark: {
    src: "/brand/mark.png",
    width: 4729,
    height: 8352,
    alt: "",
  },

  // Both colours come from the brand's own assets:
  //   background = ground of The First Confession artwork (sampled)
  //   ink        = colour of the hand-drawn R mark (sampled)
  theme: {
    background: "#800B0D",
    ink: "#E1D8D8",
  },

  sections: {
    release: { kicker: "Latest confession" },
    gatherings: { title: "Gatherings" },
    community: {
      title: "The Inner Circle",
      line: "Some things are better shared within.",
      cta: "Join",
    },
  },

  // ── Current release ───────────────────────────────────────────────────
  release: {
    title: "The First Confession",
    artist: "IN RED",
    releaseDate: "2026-11-27",
    status: "out-now",
    label: "DANCING IN RED",
    details: ["Single", "7:31"],
    artwork: {
      // Served from Apple Music's CDN, resized per screen by
      // src/lib/image-loader.ts. TODO(asset): optionally use the original
      // file in /public/releases/ (export it at ~1600px).
      src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/43/97/54439725-9452-3bb6-fdd2-040b451a7570/cover.jpg/1400x1400bb.jpg",
      width: 1400,
      height: 1400,
      alt: "The First Confession cover by Ayfer Kalsın: hand-drawn eyes on fine threads rise from red lips toward a red heart, a small golden key beside them, on deep crimson.",
    },
    artworkCredit: "Artwork by Ayfer Kalsın",
    // TODO(optional): swap for a smart link once one exists.
    primary: {
      id: "release-spotify",
      label: "Spotify",
      url: "https://open.spotify.com/track/5mdefxdEzYWQ09s2EWgPIZ",
    },
    platforms: [
      {
        id: "release-apple-music",
        platform: "apple-music",
        label: "Apple Music",
        url: "https://music.apple.com/us/album/the-first-confession/6824752949?i=6824752950",
      },
      {
        id: "release-youtube-music",
        platform: "youtube-music",
        label: "YouTube Music",
        url: "https://music.youtube.com/watch?v=pJW8aOqnnzE",
      },
      {
        id: "release-beatport",
        platform: "beatport",
        label: "Beatport",
        url: "https://www.beatport.com/release/the-first-confession/7630519",
      },
      {
        id: "release-soundcloud",
        platform: "soundcloud",
        label: "SoundCloud",
        url: null, // TODO(url): track link not found on Komi
      },
    ],
  },

  // ── Gatherings ────────────────────────────────────────────────────────
  // Add one object per upcoming event; remove it once it has passed.
  // With no events the section is not shown at all.
  // Example:
  // {
  //   id: "2027-02-istanbul",
  //   name: "Dancing In Red 002",
  //   date: "2027-02-14",
  //   time: "22:00 — late",
  //   city: "Istanbul",
  //   venue: "Venue name",
  //   cta: { label: "Tickets", url: "https://..." },
  // },
  events: [],

  // ── Inner Circle ──────────────────────────────────────────────────────
  // Currently the WhatsApp community linked from Komi ("Join the Community").
  // To move to Laylo or a mailing list: change provider, url and note.
  community: {
    provider: "whatsapp",
    url: "https://chat.whatsapp.com/Lu3oDJZGKNl9xspcuvYAv6",
    note: "Private community on WhatsApp",
  },

  // ── Links (order here = order on page) ────────────────────────────────
  links: [
    {
      id: "link-in-red-spotify",
      label: "IN RED on Spotify",
      url: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS",
    },
    {
      id: "link-soundcloud",
      label: "SoundCloud",
      url: "https://soundcloud.com/in-red-284976248",
    },
    {
      id: "link-beatport",
      label: "Beatport",
      url: "https://www.beatport.com/artist/in-red/2379230",
    },
    {
      id: "link-instagram",
      label: "Instagram",
      detail: "@dancinginredofficial",
      url: "https://www.instagram.com/dancinginredofficial/",
    },
    {
      id: "link-press-kit",
      label: "Press kit",
      detail: "PDF",
      // TODO(check): set Drive sharing to "Anyone with the link".
      url: "https://drive.google.com/file/d/1cuht0xZt9r_LQatvYUcVsSNpTj5iWqwD/view",
    },
    {
      id: "link-contact",
      label: "Contact",
      detail: "confess@dancinginred.com",
      url: "mailto:confess@dancinginred.com",
    },
    {
      id: "link-demos",
      label: "Demo submissions",
      url: null, // TODO(url): add once a real submission process exists
    },
  ],

  profiles: [
    "https://www.instagram.com/dancinginredofficial/",
    "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS",
    "https://soundcloud.com/in-red-284976248",
    "https://www.beatport.com/artist/in-red/2379230",
  ],

  footer: {
    copyright: "© 2026 DANCING IN RED",
  },

  // Privacy-friendly analytics, off by default. Examples:
  // { provider: "plausible", domain: "dancinginred.com" }
  // { provider: "umami", websiteId: "…", scriptSrc: "https://cloud.umami.is/script.js" }
  analytics: { provider: "none" },
};
