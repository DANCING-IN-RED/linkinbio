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

Two colours only: black and the logo's red. Open `src/content/site.ts`:

| To… | Change |
| --- | --- |
| add a release | copy a block in `releases` (newest first), put the cover in `src/images/` (WebP, about 800px) and import it at the top. The first release is large in New Music, the rest follow as cards. Put the new title and cover on the New Music card in `menu` too. |
| change a streaming link | the `links` of that release |
| add a gathering or a tour date | `gatherings` (events by the label) or `tourDates` (IN RED performances): `{ name: "…", date: "2027-02-14", venue: "…", city: "City, Country", link: { label: "Tickets", url: "https://…" } }`. `name` and `link` are optional. Gatherings show in The Label, tour dates in About, soonest first, and leave by themselves the day after. |
| change the live set | `live` (`null` is off) |
| change the film at the top | put a silent MP4 (portrait, 10 to 15 seconds, under 2 MB) and its first frame as WebP in `public/`, and name them in `film`. Now: 13 seconds of "Kiku Set Pick 4". |
| replace the press kit | in Google Drive, right-click the PDF → Manage versions → Upload new version: the link stays the same. For a different file, change `pressKit` and share the file with "Anyone with the link". |
| change the email or the booking subject | `email`, `bookings` |
| change the WhatsApp invite | `innerCircle` |
| change photographs | replace the file in `src/images/` under the same name |
| change the label text | `label` |
| change a card on the front page | `menu`: title, small line, picture (`null` takes it off) |

Only add real links. After a change, run `npm run build:pages`, commit and push.

The original R logo files are in `brand/` (not published). The two directions
that were not chosen (Veil, Eye) are in the git history, commit `571d52f`.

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

There is no image server, so files are served as they are. Export a cover at
about 1200px as WebP.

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
`Outbound Link Click`.
Each carries `id` (from `site.ts`) and `url`. See `src/lib/analytics.ts`.

---

## Structure

```
src/
  content/site.ts                all content
  content/types.ts               its shape
  components/Confessional.tsx    the page
  components/Confessional.module.css
  lib/useView.ts                 opening and closing About, New Music and The Label
  images/                        logo, cover, photo
  fonts/                         ATP Casualte Heavy
```

- **Colour:** black `#000` and the logo file's own red `#9B0B00`. Nothing else, except inside the cover and the photo. This red is dark on black, so keep text large and heavy, never faded.
- **Type:** ATP Casualte Heavy (Typeparties) for names, menu and links, a Latin subset of the supplied OTF. Instrument Sans (OFL) for the small lines.
