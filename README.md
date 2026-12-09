# DANCING IN RED — Links

The DANCING IN RED link-in-bio page, built to replace `dancinginred.komi.io`.
It's a single static page made with Next.js 16 (App Router), TypeScript and Tailwind CSS 4, exported as a static site.

Everything shown on the page comes from **one file: [`src/content/site.ts`](src/content/site.ts)**.

---

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands: `npm run build` (static export to `out/`), `npm run build:pages` (GitHub Pages build into `docs/`), `npm run lint`.

Requires Node 20+.

---

## Updating content

Open `src/content/site.ts`. Each block has comments. If a value is unknown,
set its `url` to `null`. Anything with a `null` url is hidden, so the page
never shows an empty or made-up link.

### A new release

Replace the `release` object:

| Field | What it does |
|---|---|
| `title`, `artist`, `label` | Text shown in section 001 |
| `releaseDate` | `"YYYY-MM-DD"`. Shown as `27.11.2026` |
| `status` | `"out-now"` shows **LISTEN NOW**, `"upcoming"` shows **PRE-SAVE** |
| `details` | Short facts under the artwork, e.g. `["Single", "7:31"]` |
| `artwork` | `src`, `width`, `height`, `alt` (describe the image itself) |
| `artworkCredit` | e.g. `"Artwork by Ayfer Kalsın"`, or `null` |
| `primary` | The destination for **Listen now**. Use a smart link here if you have one |
| `platforms` | Listed after "Also on". Entries with `url: null` are hidden |

The browser tab title and social preview are built from the release automatically.

### Events (Gatherings)

Add one object per event to `events`. Events are sorted by date.

```ts
events: [
  {
    id: "2027-02-istanbul",           // any unique id
    name: "Dancing In Red 002",
    date: "2027-02-14",               // YYYY-MM-DD
    time: "22:00 — late",             // optional
    city: "Istanbul",
    venue: "Venue name",              // optional
    cta: { label: "Tickets", url: "https://…" }, // or "RSVP", "Waitlist"…
    note: "Last tickets",             // optional, keep it factual
    // image: { src: "/events/002.jpg", width: 1800, height: 1200, alt: "…" },
  },
],
```

Remove an event once it has passed. Past events are not hidden automatically.
With no events, the Gatherings section is not shown at all.

### Inner Circle

`community` holds the join link. Right now it points to the WhatsApp community from Komi.
To switch to Laylo or a mailing list, change `provider`, `url` and `note`.
The page links out to the signup. It has no in-page email form, so it never
looks like it stores emails when it doesn't. If you later get a real signup
endpoint (Laylo, Mailchimp, etc.), build the form in
`src/components/CommunitySection.tsx` against that endpoint.

### Links

- `artist`: IN RED's own profiles (Spotify, SoundCloud, Beatport), shown together as the first row.
- `links`: the list of destinations. Their order in the file is their order on the page. Set `visible: false` to hide one without deleting it.
- `profiles`: your profile URLs for search engines (structured data). Not shown on the page.

### Copy

The Inner Circle title, line and button text,
the tagline and the copyright are in `site.ts` under `sections`, `tagline` and `footer`.

### Colours

There are only two, in `theme`, both sampled from your own assets:
`background` (`#800B0D`) is the ground of The First Confession artwork, and
`ink` (`#E1D8D8`) is the colour of the hand-drawn R mark. Secondary text and
hairlines are mixed from those two. When the next release has a different
cover, you can change `background` to that cover's ground colour, and
regenerate the paper grain to match it: edit `BASE` and `SPREAD` in
`scripts/make-grain.mjs`, then run `node scripts/make-grain.mjs`.

---

## Logo and artwork

**The R logo.** The original files are in `brand/` (not published):

| File | Use |
|---|---|
| `logo-r-black.webp` | master shape (transparent) |
| `logo-r-red.webp` | official red `#9B0B00` (transparent); used for the favicon |
| `logo-r-pale-on-white.jpg` | official pale `#E1D9D7` on white |
| `logo-r-pale.png` | pale on transparent: the master shape filled with `#E1D9D7`, for dark or red grounds |

The page uses `public/brand/mark.png` (the pale version at 1000px), the favicon
is `src/app/icon.png` (the red version), and the iPhone home-screen icon is
`src/app/apple-icon.png` (the pale version on the cover red). If you get an SVG
of the logo, replace `mark.png` and update `mark` in `site.ts`.

**The name.** "DANCING IN RED" is set in type next to the logo. If there is a
separate wordmark file, add it to `public/brand/` and set `logo` in `site.ts`;
it then replaces the typeset name.

**The cover.** It currently loads from Apple Music's CDN in the size each screen
needs. To use the original file, put it at `public/releases/the-first-confession.jpg`
(about 1600px), set `release.artwork.src = "/releases/the-first-confession.jpg"`
and set the width and height to match.

Images are never cropped: the cover is shown at its own aspect ratio.

---

## Hosting on GitHub Pages

Target address: **https://dancinginred.com/linkinbio**

The site is a static export (`output: "export"` in `next.config.ts`):
`npm run build` writes plain files to `out/`, and no server is needed.
`npm run build:pages` builds it for the path `/linkinbio` into `docs/`
(with `.nojekyll`).

### Setup (one time)

1. Create a free GitHub **organization** called `DANCING-IN-RED`. Add Tim as a member.
2. In that organization, create an empty repository called **`linkinbio`**.
3. Push this project to it:
   ```bash
   git remote add origin https://github.com/DANCING-IN-RED/linkinbio.git
   git push -u origin main
   ```
4. In the repository, go to Settings → Pages → Source: *Deploy from a branch*, then pick branch `main` and folder `/docs`.

The site is then live at `https://dancing-in-red.github.io/linkinbio/`.

### Updating

```bash
npm run build:pages
git add -A && git commit -m "Update links" && git push
```

### Images on a static host

Next's image optimiser needs a server, so `src/lib/image-loader.ts` asks the
CDNs that host the artwork for the right size instead (Apple Music artwork is
served as WebP at the width the screen needs). Files in `public/` are served
as-is, so export a local cover at about 1600px.

Komi blocks its images from being shown on other sites, so never point
an image at `cdn.komi.io`.

## Moving to dancinginred.com/linkinbio (later)

GitHub serves an organization's project pages under the organization's
custom domain. Once `dancinginred.com` is attached to the organization, the
`linkinbio` repository appears at `dancinginred.com/linkinbio` automatically,
with no rebuild needed, because the path is already `/linkinbio`.

1. Create a repository `dancing-in-red.github.io` in the organization. This becomes the root of `dancinginred.com` (the future main website; even a single holding page will do).
2. In that repository, go to Settings → Pages → Custom domain and enter `dancinginred.com`. Turn on "Enforce HTTPS" once it's offered.
3. At the domain's DNS provider, add these records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `dancing-in-red.github.io`
4. Optionally, verify the domain under the organization's Settings → Pages to protect it from takeover.

**This replaces the current GoDaddy "Launching soon" page** on dancinginred.com.
Plan that switch deliberately.

The canonical URL in `site.ts` is already `https://dancinginred.com/linkinbio`.
After the move, update the Instagram bio link.

---

## Analytics

Analytics are off by default and no trackers load. To enable a privacy-friendly provider,
set `analytics` in `site.ts`:

```ts
analytics: { provider: "plausible", domain: "dancinginred.com" }
// or
analytics: { provider: "umami", websiteId: "…", scriptSrc: "https://cloud.umami.is/script.js" }
```

The provider records page visits. Clicks are sent as custom events:
`Release Link Click`, `Event RSVP Click`, `Community Signup Click`, `Outbound Link Click`.
Each carries `id` (from `site.ts`) and `url`. See `src/lib/analytics.ts`.

---

## Structure

```
src/
  app/
    layout.tsx        font, metadata, theme colours, analytics
    page.tsx          layout (mobile column / desktop two columns) + JSON-LD
    globals.css       design tokens, type scale, interaction + motion
    icon.png          favicon (red R logo)
    apple-icon.png    iPhone home-screen icon
  content/
    site.ts           ← all content
    types.ts          content model
  components/
    BrandHeader.tsx   name, tagline, mark
    FeaturedRelease.tsx  ReleaseArtwork + FeaturedRelease (title, listen)
    EventsSection.tsx
    CommunitySection.tsx
    EditorialLinkList.tsx
    Footer.tsx
    Arrow.tsx, OutboundTracker.tsx, AnalyticsScript.tsx
  lib/
    analytics.ts, format.ts
```

## Design system (summary)

- **Colour:** two colours only, both from your own assets: the cover's crimson ground for the page and the R mark's pale rose for text. The cover sits on its own colour, so it has no visible frame.
- **Ground:** the page is the cover's paper: a fine grain matched to the grain measured on the artwork, plus two very soft patches like the painting's uneven wash (`src/assets/grain.png`, made by `scripts/make-grain.mjs`). The cover sits on top, untouched, so its edges dissolve into the page.
- **Type:** two faces. **ATP Casualte Heavy** (Typeparties) is the brand's header and title font: the name in the header, the release title (in capitals) and the section headings. It's self-hosted from `src/fonts/atp-casualte-heavy.woff2`, a Latin subset made from the supplied OTF with `pyftsubset` (fonttools). Everything else is **Instrument Sans** (variable, self-hosted via `next/font`, OFL), in sentence case. No micro-labels or section numbers.
- **Scale:** 13px captions · 15px body · 18px links · 22px headings · fluid condensed release title.
- **Layout:** on mobile, a single column on one left margin. The cover is sized so the title and "Listen now" fit on the first screen, even in Instagram's in-app browser. On desktop, the artwork holds the left of the screen while the right column scrolls beside it.
- **Actions:** one filled button (Listen now), one outlined button (Join the Inner Circle) and a plain list of links. Each service appears once.
- **Hand-drawn details:** dividers are slightly uneven drawn lines (three variants) and arrows are bowed strokes with round ends, echoing the ink on the cover. No cards, shadows or rounded corners.
- **Signature detail:** on load, the cover's drawing fades up out of the red ground. Name, logo and text are there from the first frame. It uses opacity only, the artwork is never altered, and it is off under `prefers-reduced-motion`.
