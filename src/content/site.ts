import cover from "@/images/the-first-confession.webp";
import duo from "@/images/in-red.webp";
import type { SiteConfig } from "./types";

/** Everything on the page. Never add a guessed link here. */
export const site: SiteConfig = {
  name: "DANCING IN RED",
  description:
    "DANCING IN RED — independent record label, music and gatherings. Home of IN RED.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dancinginred.com/linkinbio",

  // Music. Newest first; the newest cover is the picture behind the screen.
  releases: [
    {
      title: "The First Confession",
      artist: "IN RED",
      date: "27 November 2026",
      cover: {
        image: cover,
        alt: "The First Confession cover by Ayfer Kalsın: hand-drawn eyes on fine threads rise from red lips toward a red heart",
      },
      links: [
        { id: "release-spotify", label: "Spotify", url: "https://open.spotify.com/track/5mdefxdEzYWQ09s2EWgPIZ" },
        { id: "release-apple-music", label: "Apple Music", url: "https://music.apple.com/us/album/the-first-confession/6824752949?i=6824752950" },
        { id: "release-youtube-music", label: "YouTube Music", url: "https://music.youtube.com/watch?v=pJW8aOqnnzE" },
        { id: "release-beatport", label: "Beatport", url: "https://www.beatport.com/release/the-first-confession/7630519" },
      ],
    },
  ],

  // Gatherings. While this is empty the word is not in the menu.
  gatherings: [],

  // The Inner Circle: the WhatsApp community.
  innerCircle: "https://chat.whatsapp.com/Lu3oDJZGKNl9xspcuvYAv6",

  inRed: {
    members: "Leo Bakiri, Tim Parelias",
    photo: { image: duo, alt: "IN RED: two men standing against a red wall, one blurred in motion" },
    links: [
      { id: "artist-spotify", label: "Spotify", url: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS" },
      { id: "artist-soundcloud", label: "SoundCloud", url: "https://soundcloud.com/in-red-284976248" },
      { id: "artist-beatport", label: "Beatport", url: "https://www.beatport.com/artist/in-red/2379230" },
      { id: "live-kiku-room", label: "Live at Kiku Room", url: "https://www.youtube.com/watch?v=yTGn6Jx0Rlk" },
    ],
  },

  pressKit: "https://drive.google.com/file/d/1cuht0xZt9r_LQatvYUcVsSNpTj5iWqwD/view",
  email: "confess@dancinginred.com",

  socials: [
    { id: "instagram", icon: "instagram", label: "Instagram", url: "https://www.instagram.com/dancinginredofficial/" },
    { id: "spotify", icon: "spotify", label: "Spotify", url: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS" },
    { id: "soundcloud", icon: "soundcloud", label: "SoundCloud", url: "https://soundcloud.com/in-red-284976248" },
    { id: "beatport", icon: "beatport", label: "Beatport", url: "https://www.beatport.com/artist/in-red/2379230" },
  ],

  // Off by default. e.g. { provider: "plausible", domain: "dancinginred.com" }
  analytics: { provider: "none" },
};
