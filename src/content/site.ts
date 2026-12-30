import assembly from "@/images/assembly-2-0.webp";
import honey from "@/images/dont-be-afraid-honey.webp";
import duo from "@/images/in-red.webp";
import leo from "@/images/leo-bakiri.webp";
import booth from "@/images/at-the-booth.webp";
import kiku from "@/images/live-at-kiku-room.webp";
import eyes from "@/images/my-eyes-your-eyes.webp";
import logo from "@/images/logo.webp";
import kit from "@/images/press-kit.webp";
import confession from "@/images/the-first-confession.webp";
import tiedUp from "@/images/tied-up.webp";
import tim from "@/images/tim-parelias.webp";
import type { SiteConfig } from "./types";

/** Everything on the page. Never add a guessed link here. */
export const site: SiteConfig = {
  name: "DANCING IN RED",
  description: "DANCING IN RED — independent record label, music and gatherings. Home of IN RED.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dancinginred.com/linkinbio",

  // The four cards on the front page. null takes one off.
  menu: {
    about: { title: "About", line: "IN RED", image: booth },
    newMusic: { title: "New Music", line: "The First Confession", image: confession },
    pressKit: { title: "Press Kit", line: "November 2026", image: kit },
    label: { title: "The Label", line: "DANCING IN RED", image: logo },
  },

  // Plays silently at the top, in a loop.
  film: { video: "kiku-room.mp4", poster: "kiku-room.webp" },

  // The recorded set, in New Music.
  live: {
    title: "Live at Kiku Room",
    detail: "The full set from The First Confession release party, San Diego",
    cover: { image: kiku, alt: "IN RED behind the decks at Kiku Room, seen over the crowd" },
    url: "https://www.youtube.com/watch?v=yTGn6Jx0Rlk",
  },

  innerCircle: "https://chat.whatsapp.com/Lu3oDJZGKNl9xspcuvYAv6",
  email: "confess@dancinginred.com",
  bookings: { email: "confess@dancinginred.com", subject: "IN RED — Booking Inquiry" },

  // The PDF on Google Drive. It must be shared with "Anyone with the link".
  pressKit: "https://drive.google.com/file/d/1yvJDILu6SnGYgni019SYtkpVmOqVxCtS/view",

  // Under the film.
  socials: {
    instagram: "https://www.instagram.com/dancinginredofficial/",
    spotify: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS",
    soundcloud: "https://soundcloud.com/in-red-284976248",
    youtube: "https://www.youtube.com/@dancinginredofficial",
    beatport: "https://www.beatport.com/artist/in-red/2379230",
  },

  // Newest first. The first one is large in New Music, the rest follow as cards. A new one also goes on the New Music card in `menu`.
  releases: [
    {
      title: "The First Confession",
      artist: "Tim Parelias, Leo Bakiri, IN RED",
      date: "2026-11-27",
      catalogue: "DIR001",
      cover: {
        image: confession,
        alt: "The First Confession cover by Ayfer Kalsın: hand-drawn eyes on fine threads rise from red lips toward a red heart",
      },
      links: {
        spotify: "https://open.spotify.com/track/5mdefxdEzYWQ09s2EWgPIZ",
        appleMusic: "https://music.apple.com/us/album/the-first-confession/6824752949?i=6824752950",
        youtubeMusic: "https://music.youtube.com/watch?v=pJW8aOqnnzE",
        beatport: "https://www.beatport.com/release/the-first-confession/7630519",
      },
    },
    {
      title: "Don’t Be Afraid, Honey",
      artist: "Tim Parelias, Leo Bakiri, IN RED",
      date: "2026-10-16",
      cover: { image: honey, alt: "Don’t Be Afraid, Honey cover" },
      links: {
        spotify: "https://open.spotify.com/track/6wUvh1EurxZZkcuaCLkOye",
        appleMusic: "https://music.apple.com/us/album/dont-be-afraid-honey-single/6812822152",
        beatport: "https://www.beatport.com/release/dont-be-afraid-honey/7479419",
      },
    },
    {
      title: "My Eyes Your Eyes",
      artist: "Tim Parelias, Leo Bakiri, IN RED",
      date: "2026-06-26",
      note: "3-track EP",
      cover: { image: eyes, alt: "My Eyes Your Eyes cover: a pearl at the centre of a glass flower" },
      links: {
        spotify: "https://open.spotify.com/album/0m7yYPjWGUYeA4Z2BDX4js",
        appleMusic: "https://music.apple.com/us/album/my-eyes-your-eyes-single/6778115352",
        beatport: "https://www.beatport.com/release/my-eyes-your-eyes/7039303",
      },
    },
    {
      title: "Smooth Criminal",
      artist: "Tim Parelias, IN RED",
      date: "2026-06-12",
      note: "On Assembly 2.0",
      cover: { image: assembly, alt: "Assembly 2.0 cover" },
      links: {
        spotify: "https://open.spotify.com/track/5joeIcyJy8z8ob0r9Q1RpG",
        appleMusic: "https://music.apple.com/us/album/smooth-criminal/6771956916?i=6771957463",
        beatport: "https://www.beatport.com/release/assembly-20/6968443",
      },
    },
    {
      title: "Tied Up",
      artist: "Tim Parelias, Leo Bakiri",
      date: "2024-11-29",
      note: "With Chamomile",
      cover: { image: tiedUp, alt: "Tied Up cover: a drawn orange figure with a yellow butterfly head" },
      links: {
        spotify: "https://open.spotify.com/album/2NrjEWoNVJctJwXP54Nd7P",
        appleMusic: "https://music.apple.com/us/album/tied-up-single/1825187054",
        beatport: "https://www.beatport.com/release/tied-up/4816950",
      },
    },
  ],

  // Dates show as soon as there is one, soonest first, and leave the day after.
  // Events by DANCING IN RED, shown in The Label. Shape: see Event in types.ts.
  gatherings: [],

  // Every confirmed IN RED performance, whoever organises it, shown in About.
  tourDates: [],

  // Word for word from the launch carousel.
  label: {
    text: [
      "An Independent Record Label & Creative World.",
      "DANCING IN RED is a home for our sound, free from rules and creative limitations.",
      "At its heart is confession: expressing through music what we don’t always say out loud.",
    ],
  },

  about: {
    photo: { image: duo, alt: "IN RED: two men standing against a red wall, one blurred in motion" },
    // Taken word for word from the IN RED biography.
    biography: [
      "IN RED is a duo project created by Tim Parelias and Leo Bakiri.",
      "IN RED brings together Tim Parelias and Leo Bakiri’s passion for emotionally charged club music, balancing cinematic melodies with dancefloor-focused grooves.",
      "Red is the most honest expression of how the duo experiences music itself.",
    ],
    links: {
      instagram: "https://www.instagram.com/dancinginredofficial/",
      spotify: "https://open.spotify.com/artist/3cevZJwKC8Sx3EXg6mq3QS",
      soundcloud: "https://soundcloud.com/in-red-284976248",
      beatport: "https://www.beatport.com/artist/in-red/2379230",
    },
    artists: [
      {
        name: "Leo Bakiri",
        photo: { image: leo, alt: "Leo Bakiri" },
        links: {
          instagram: "https://www.instagram.com/leobakiri/",
          spotify: "https://open.spotify.com/artist/2blW6dT2ezbxq0ovxGQ53z",
          soundcloud: "https://soundcloud.com/leobakiri",
        },
      },
      {
        name: "Tim Parelias",
        photo: { image: tim, alt: "Tim Parelias" },
        links: {
          instagram: "https://www.instagram.com/timparelias/",
          spotify: "https://open.spotify.com/artist/0j31sw62LHN8ii4kb7loRc",
          soundcloud: "https://soundcloud.com/tim_parelias",
        },
      },
    ],
  },

  // Off by default. e.g. { provider: "plausible", domain: "dancinginred.com" }
  analytics: { provider: "none" },
};
