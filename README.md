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

The logo behind a screen, two headers with their links, and the picture behind it. Two colours only.
**DANCING IN RED** holds Music, Gatherings, The Inner Circle and Contact. **IN RED** holds Profile and Press Kit.
Open `src/content/site.ts`:

- `releases`: Music. Newest first; the newest cover sits behind the screen. Put covers in `src/images/`.
- `gatherings`: while this is empty, Gatherings is not in the menu. Add an event and it appears.
- `innerCircle`, `pressKit`, `email`: The Inner Circle, Press Kit, Contact.
- `inRed`: the duo's photo and profiles.
- `socials`: the small icons.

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
  lib/useView.ts                 opening and closing Music, IN RED, Gatherings
  images/                        screen, cover, photo
  fonts/                         ATP Casualte Heavy
scripts/screen.py                draws the screen from the supplied logo
```

- **Colour:** black `#000` and the logo file's own red `#9B0B00`. Nothing else, except inside the cover and the photo. This red is dark on black, so keep text large and heavy, never faded.
- **Type:** ATP Casualte Heavy (Typeparties) for names, menu and links, a Latin subset of the supplied OTF. Instrument Sans (OFL) for the small lines.
