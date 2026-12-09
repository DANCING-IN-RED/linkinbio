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

- `links`: the list of destinations. Their order in the file is their order on the page. Set `visible: false` to hide one without deleting it.
- `profiles`: your profile URLs for search engines (structured data). Not shown on the page.

### Copy

The kicker ("Latest confession"), the Inner Circle title, line and button text,
the tagline and the copyright are in `site.ts` under `sections`, `tagline` and `footer`.

### Colours

There are only two, in `theme`, both sampled from your own assets:
`background` (`#800B0D`) is the ground of The First Confession artwork, and
`ink` (`#E1D8D8`) is the colour of the hand-drawn R mark. Secondary text and
hairlines are mixed from those two. When the next release has a different
cover, you can change `background` to that cover's ground colour.

---

## Replacing the logo and artwork

The repository has no brand files yet. Until you add them, the page:

- **sets the name as type.** To use the official logo, add it as
  `public/brand/dancing-in-red-logo.svg` (SVG preferred) and set `logo` in `site.ts`.
  The commented example there shows the format.
- **loads the cover from Apple Music's CDN** (1400×1400). Put the original file at
  `public/releases/the-first-confession.jpg` and set
  `release.artwork.src = "/releases/the-first-confession.jpg"` with the correct width and height.
- **loads the "R" mark (top right) from Komi's CDN.** Copy the original to
  `public/brand/mark.png` and update `mark.src`. **Komi will stop serving it if the Komi account closes.**

Images are never cropped: the cover is shown at its own aspect ratio.

The favicon is `src/app/icon.svg`, a plain square in the cover's red. Replace it with a real brand icon when you have one.

---

## Hosting on GitHub Pages

The site is a static export (`output: "export"` in `next.config.ts`):
`npm run build` writes plain files to `out/`. No server is needed.

A GitHub *project* page lives under a sub-path
(`https://<user>.github.io/dancing-in-red-links/`), so the build needs that
path as `NEXT_PUBLIC_BASE_PATH`.

**Option A: build into `docs/` (same as the tennis app)**

```bash
npm run build:pages        # builds with base path /dancing-in-red-links → docs/ (+ .nojekyll)
git add docs && git commit -m "Build site" && git push
```

In the repository, go to Settings → Pages → Source: *Deploy from a branch*, then pick branch `main` and folder `/docs`.
If the repository has a different name, run
`NEXT_PUBLIC_BASE_PATH=/<repo-name> npm run build:pages`.

**Option B: a GitHub Actions workflow** builds the site on every push, so
`docs/` doesn't need to be committed. In that case set Settings → Pages → Source: *GitHub Actions*.

### Images on a static host

Next's image optimiser needs a server, so `src/lib/image-loader.ts` asks the
CDNs that host the artwork for the right size instead (Apple Music artwork is
served as WebP at the width the screen needs). Files in `public/` are served
as-is, so export a local cover at about 1600px.

**Komi blocks its images from being shown on other sites**, so the R mark must
be a local file (`public/brand/mark.png`). Don't point `mark.src` at
`cdn.komi.io`.

## Hosting at dancinginred.com/links (later)

`dancinginred.com` currently shows a "Launching soon" page on GoDaddy Website Builder.
Nothing here touches DNS. When you're ready, pick one of these:

- **Build with `NEXT_PUBLIC_BASE_PATH=/links`** and place the contents of `out/` in the `/links` folder of whatever hosts the main site.
- **Use a subdomain:** point `links.dancinginred.com` at GitHub Pages with a CNAME record and a `public/CNAME` file, build with an empty base path, then redirect `/links` to it.

Update `NEXT_PUBLIC_SITE_URL` if the final address differs from
`https://dancinginred.com/links`. Then update the Instagram bio link.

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
    icon.svg          favicon (placeholder)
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
- **Type:** Instrument Sans (variable, self-hosted via `next/font`, OFL). Sentence case everywhere except the name. No micro-labels or section numbers.
- **Scale:** 13px captions · 15px body · 18px links · 22px headings · fluid release title.
- **Layout:** on mobile, a single column with the artwork full width. On desktop, the artwork holds the left of the screen while the right column scrolls beside it.
- **Actions:** one filled button (Listen now), one outlined button (Join the Inner Circle) and a plain list of links separated by hairlines. No cards, shadows, gradients or rounded corners.
- **Signature detail:** on load, the cover's drawing fades up out of the red ground. It uses opacity only, the artwork is never altered, and it is off under `prefers-reduced-motion`.
