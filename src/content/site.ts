import type { SiteConfig } from "./types";

/**
 * Everything on the page, top to bottom: photo, logo, icons, items.
 * Same content and order as dancinginred.komi.io (checked 29 Dec 2026).
 * Never add a guessed link here.
 */
export const site: SiteConfig = {
  name: "DANCING IN RED",
  title: "DANCING IN RED — The First Confession out now",
  description:
    "DANCING IN RED — independent record label, music and gatherings. Home of IN RED.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dancinginred.com/linkinbio",
  shareImage: {
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/43/97/54439725-9452-3bb6-fdd2-040b451a7570/cover.jpg/1400x1400bb.jpg",
    width: 1400,
    height: 1400,
    alt: "The First Confession — IN RED",
  },
  theme: {
    background: "#800B0D", // ground of The First Confession cover
    ink: "#E1D9D7", // pale colour of the R logo
  },

  photo: {
    src: "/images/in-red.webp",
    width: 1080,
    height: 1350,
    alt: "IN RED: two men standing against a red wall, one blurred in motion",
  },
  logo: { src: "/brand/mark.png", width: 566, height: 1000, alt: "DANCING IN RED" },

  icons: [
    { id: "instagram", icon: "instagram", label: "Instagram", url: "https://www.instagram.com/dancinginredofficial/" },
    { id: "spotify", icon: "spotify", label: "Spotify", url: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS" },
    { id: "soundcloud", icon: "soundcloud", label: "SoundCloud", url: "https://soundcloud.com/in-red-284976248" },
    { id: "beatport", icon: "beatport", label: "Beatport", url: "https://www.beatport.com/artist/in-red/2379230" },
    { id: "email", icon: "mail", label: "Email", url: "mailto:confess@dancinginred.com" },
  ],

  groups: [
    {
      title: "DANCING IN RED",
      items: [
        {
          id: "live-kiku-room",
          title: "IN RED Live @ Kiku Room",
          detail: "San Diego, Nov 2026 | ‘The First Confession’ Release Party",
          thumb: "/images/live-kiku-room.webp",
          url: "https://www.youtube.com/watch?v=yTGn6Jx0Rlk",
        },
        {
          id: "the-first-confession",
          title: "The First Confession",
          detail: "Tim Parelias, Leo Bakiri, IN RED",
          thumb: "/images/the-first-confession.webp",
          options: [
            { id: "release-spotify", label: "Spotify", url: "https://open.spotify.com/track/5mdefxdEzYWQ09s2EWgPIZ" },
            { id: "release-apple-music", label: "Apple Music", url: "https://music.apple.com/us/album/the-first-confession/6824752949?i=6824752950" },
            { id: "release-youtube-music", label: "YouTube Music", url: "https://music.youtube.com/watch?v=pJW8aOqnnzE" },
            { id: "release-beatport", label: "Beatport", url: "https://www.beatport.com/release/the-first-confession/7630519" },
          ],
        },
        {
          id: "community",
          title: "Join the Community",
          thumb: "/images/community.webp",
          url: "https://chat.whatsapp.com/Lu3oDJZGKNl9xspcuvYAv6",
        },
      ],
    },
    {
      title: "IN RED",
      items: [
        {
          id: "press-kit",
          title: "Press Kit",
          thumb: "/images/press-kit.webp",
          url: "https://drive.google.com/file/d/1cuht0xZt9r_LQatvYUcVsSNpTj5iWqwD/view",
        },
      ],
    },
  ],

  // Off by default. e.g. { provider: "plausible", domain: "dancinginred.com" }
  analytics: { provider: "none" },
};
