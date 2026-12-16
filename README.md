# DramaLance (`dramalance.com`)

English affiliate site that ranks and reviews short drama apps (DramaBox, ReelShort, etc.).

Built with **Astro** (static) + **Tailwind CSS**, intended for **Cloudflare Pages**.

## Prerequisites

- Node.js 22+
- npm 10+

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Static build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

## Deploy (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy dist --project-name dramalance
```

Or connect the Git repo in the Cloudflare dashboard (build command `npm run build`, output `dist`).

## Project status

- [x] Step 1 — Astro + Tailwind skeleton, tsconfig, ESLint
- [x] Step 2 — `apps.ts` data model + ranking homepage
- [x] Step 3 — Review / compare / guide templates + content collections
- [x] Step 4 — AffiliateLink + disclosure injection
- [x] Step 5 — SEO (meta, sitemap, JSON-LD)
- [x] Step 6 — First-hand copy for 5 reviews / 5 compares / 4 guides
- [x] Step 7 — Deploy docs + Lighthouse self-check notes

## Key paths

- Brand / domain constants: `src/data/site.ts`
- App catalog (prices/scores): `src/data/apps.ts`
- Affiliate URLs: `src/data/affiliate.ts`
- Content: `src/content/reviews|compares|guides/`
- SEO helpers: `src/lib/seo.ts`

## Deploy to Cloudflare Pages (detailed)

### Option A — Dashboard (easiest while learning)

1. Push this repo to GitHub / GitLab.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → Connect git repo.
3. Build settings:
   - Framework preset: `Astro` (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `22` (Environment variable `NODE_VERSION=22` if needed)
4. After first deploy, open **Custom domains** → add `dramalance.com` + `www`.
5. At your domain registrar, point DNS to Cloudflare (orange-cloud proxy OK).

### Option B — CLI

```bash
npm install -g wrangler
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name dramalance
```

Then attach `dramalance.com` in the Cloudflare Pages project settings.

### After go-live checklist

1. Paste real tracking URLs for ShortMax and GoodShort into `src/data/affiliate.ts`. DramaBox, ReelShort, and NetShort already use DramaCPS links. Do not add a custom redirect wrapper.
2. Submit `https://dramalance.com/sitemap-index.xml` in Google Search Console.
3. Verify prices in `src/data/apps.ts` against each official app.
4. First-hand copy is already written under `src/content/` (5 reviews, 5 compares, 4 guides).

## Lighthouse / SEO self-check

```bash
npm run build
npm run preview
# other terminal:
npx unlighthouse --site http://127.0.0.1:4321 --desktop
# or Chrome DevTools → Lighthouse → SEO category on a few URLs
```

Target: SEO score ≥ 95. This repo already ships per-page title/description/canonical, OG/Twitter tags, `robots.txt`, sitemap, and Article/FAQ/Breadcrumb JSON-LD on content pages.

## Data notes

- Change prices/scores in `src/data/apps.ts` only.
- DramaBox, ReelShort, and NetShort already use real DramaCPS links in `src/data/affiliate.ts`. ShortMax and GoodShort are still `REPLACE_WITH_DRAMACPS_TRACKING_LINK`.
- Verify all prices against official apps before publishing.

## Compliance checklist (do not skip)

- Any page with affiliate CTAs must set `showAffiliateDisclosure` (top-of-page copy: “This post contains affiliate links…”).
- Keep `/legal/disclosure/`, `/legal/privacy/`, and `/legal/cookies/` reachable from the footer.
- Use `AffiliateLink` only; never strip `rel="sponsored noopener"`.
