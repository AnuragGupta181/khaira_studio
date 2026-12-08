# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website for Khaira Digital Solution Private Limited, live at `https://www.khairadigital.com`. It is a Next.js 15 App Router site (React 19, Tailwind CSS v4, JavaScript, no TypeScript config). There is no database and no test suite. The `/api/*` routes are stubs.

## Commands

Package manager is pnpm (`pnpm-lock.yaml`).

- `pnpm dev`: dev server with Turbopack on http://localhost:3000
- `pnpm build`: production build. `postbuild` then runs `next-sitemap` automatically.
- `pnpm start`: serve the production build
- `pnpm lint`: ESLint (`next/core-web-vitals`, flat config in `eslint.config.mjs`)

No test runner is configured.

## Architecture

Every page is on the design kit: the homepage, header and footer, and the inner pages (`about`, `projects`, `contact`, `consultancy`, `marketing`, `advertise`, `business/pricing`, the legal and support pages). Each inner page is a server component with its own CSS file beside it (`app/about/about.css`, `app/contact/contact.css`, ...); the legal and support pages share `app/components/legal.css`. Each page's top comment records its dealt hero and moment.

- **Design kit (plain CSS/JS in `public/assets/`)**: copied from the design-taste-frontend skill. `system.css` holds tokens, grid, buttons, nav, footer and forms; `system.js`, `motion/motion.js` and `layout/layout.js` add the nav sheet, hover motion, form validation and the scroll moments (`moments/`). Treat these files as vendored: do not edit them; add page rules in a page CSS file (see `app/home.css`).
- **CSS layering is load-bearing.** `public/assets/kit.css` imports the kit into `@layer kit`, and `app/globals.css` declares the order `theme, base, kit, components, utilities`. The kit beats Tailwind's preflight, and Tailwind utilities still win on the old inner pages. Never redefine kit tokens (`--muted`, `--accent`, `--card`, `--ink`, `--line`) unlayered in `globals.css`: unlayered tokens override the kit and wash out text.
- **Root layout (`app/layout.js`)**: sets `<html data-type data-radius data-buttons data-motion>` (read by the kit), the palette block (`html:root` with `--p-*` tokens and the Schibsted Grotesk font from `next/font`), site metadata, JSON-LD (`ProfessionalService` + products), `SiteHeader`, `SiteFooter`, the phone action bar, and the kit scripts via `next/script` (`afterInteractive`, so they run after hydration).
- **Header and footer links are plain `<a>`, not `<Link>`, on purpose**: the kit scripts bind on page load, so jumps to the homepage must be full loads. Nav links use `/#section` so they work from any page.
- **Homepage (`app/page.js`) is a server component**; the kit scripts mutate its DOM after hydration. The one client component is `app/components/ProductCarousel.js` (product screens: stacked slides, buttons, dots, arrow keys, swipe; no autoplay and no scroll-snap, which the kit's checker fails). Each `main > section` is exactly one or two screens tall (the kit's rule); phone height overrides use `style={{ "--hm": 2 }}`.
- **Content lives in `lib/site.js`**: company facts, main action, AI and engineering services (each with an `icon` name), tools, products (each with a `screens` list), process steps, FAQ and footer columns. The homepage, header, footer, JSON-LD, credits page and sitemap all read from it. Edit copy there, not in the JSX.
- **Photos**: homepage photographs are licensed Wikimedia Commons stand-ins in `public/assets/img/` (licences in `credits.json`, listed on `/credits`; update the `USED` set in `app/credits/page.js` when a photo is added or dropped). No hardware photos (servers, chips, boards): the client sells software. Product screens are the client's own; the originals are in `public/cityweaver/` and `public/teaching/`, the 1280px WebP copies the homepage uses are in `public/products/`.
- **Illustrations (`public/art/`)**: drawn in code with the anidoodle skill, isometric style, white page, navy ink, one brand blue (`#1d4ed8`). Source is a sibling project outside this repo, `../khaira-art` (`src/canvas-core/khairaKit.ts` holds the shared parts; `approach.ts`, `ai.ts`, `questions.ts`, `contact.ts`, `about.ts`, `projects.ts`, `consultancy.ts`, `marketing.ts`; each page still has a `src/hosts/page-<name>.ts`). Render with `node tools/still.mjs <name> --frame 0 --out out/<name>.png --scale 2` or `node tools/render.mjs approach --out out/approach.mp4`, then convert to WebP/WebM with ffmpeg. The approach loop has a reduced-motion still.
- **Logo (`brand/`)**: Pixel K symbol; files, colours and rules in `brand/README.md`, rebuild with `python3 brand/source/build_brand.py .`. Header and footer show `BrandMark.js` plus a two-line name, "Khaira Digital Solution" over "Private Limited" (`.brand-name` in `globals.css`). Favicon: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`. JSON-LD logo: `public/brand/khaira-logo-512.png`.
- **Icons (`public/icons/`)**: Icons8 Fluent PNGs at 96px, one pack only, no emoji. The plan has no SVG access through the Icons8 MCP, so PNG is the format. Credit "Icons by Icons8" stays in the footer and on `/credits`.
- **Name**: the company is "Khaira Digital Solution" (legal name "Khaira Digital Solution Private Limited", `COMPANY.legalName`). Never write "Khaira Studio" or "the studio" as its name, in copy, metadata or alt text. `brand/` lockups draw "Khaira Digital Solution"; the legal lockup adds "Private Limited".
- **Copy stance**: a remote team. Do not put Noida or any office address on any page; the registered address stays only in `COMPANY.postal` for the JSON-LD. No hardware, IoT, embedded or firmware claims, and no invented numbers or prices (pricing says "Price on request").
- **Every main action** is "Request a proposal" to `/#proposal`; `/contact` carries its own copy of the same form.
- **Legal and support pages** (`app/legal/*`, `help`, `accessibility`, `report-abuse`) all render through the shared `LegalPageLayout.js`.
- **Path alias**: `@/*` maps to the repo root (`jsconfig.json`).

## SEO: keep these in sync

Developer guide to copy, images, metadata, JSON-LD and the sitemap: `docs/content-and-seo.md`.

Adding or renaming a page means updating the route list by hand in **`app/sitemap.js`** (hardcoded `routes` array). Sitemap is also generated at build by `next-sitemap` (`next-sitemap.config.cjs`) into `public/sitemap*.xml` and `public/robots.txt`, and `app/robots.js` exists too. The site URL lives in `lib/site.js` (`SITE_URL`) but is still hardcoded in `next-sitemap.config.cjs`.

## Gotchas

- Design-kit check scripts (screenshots, Chrome) must use a Chrome profile outside the project. A profile inside the repo leaves socket files that crash Turbopack and Tailwind's class scan (`os error 6`). `globals.css` excludes `.taste-skill/`, `shots/` and `public/assets/` from the Tailwind scan.
- Kit class names clash with Tailwind v4 utilities (`start-7` is `inset-inline-start`, `grid` is `display: grid` in the utilities layer). `globals.css` keeps kit files (`app/page.js`, `SiteHeader`, `SiteFooter`, `ProductCarousel`, `BrandMark`, `credits`, every inner page folder, `LegalPageLayout`) and this `CLAUDE.md` out of the Tailwind scan with `@source not`, and restates the kit's phone `display: flex` rule for `.grid.fill`. Tailwind scans every text file in the repo, docs included: a doc that names a kit class brings the clash back. Add any new kit page or such doc to that list.
- If the dev server serves stale CSS after edits, stop it, delete `.next/` and start it again.
- Run one dev server only. A second `pnpm dev` (say on :3001) shares `.next/` with the first and both start returning 500s.
- Moments live in `public/assets/moments/<id>/` (now `photo-chapters`, `word-highlight`, `picture-develops`, `pinned-chapters`). A dealt moment missing there is copied whole from the skill's `assets/moments/<id>/`, without its `demo.html`.
- Plain `<a>` links to pages trip ESLint's `@next/next/no-html-link-for-pages`; kit pages disable it at the top of the file with the reason.
- The gate is armed per page (`.taste-skill/gate.json`, 3 rounds). Arming another page replaces the homepage's state.
- Design checks: `node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs --start http://localhost:3000/ --kind service --category "AI and software engineering services" --primary "Request a proposal"`, then `gate.mjs --profile <a temp folder>` until `GATE: PASS`. Waivers (5 at most, one finding each) are in `.taste-skill/waivers.json`.
- `next.config.mjs` uses `images.domains`. Any new remote image host must be added there, or `next/image` will fail.
- `package.json` name is `finalpro` and the `description` / `main` fields are leftover boilerplate. Ignore them.
- **Minified kit**: `pnpm build` runs `tools/minify-assets.mjs` (prebuild) and writes minified copies of `public/assets` CSS and JS to `public/assets-min/` (git-ignored). `next.config.mjs` rewrites `/assets/*.css|js` to them when the folder exists. Never edit the copies; edit the sources, and `pnpm dev` serves the sources.
- **Analytics and cookies**: Google Tag Manager (`GTM_ID` in `lib/site.js`) loads through `@next/third-parties` in `app/layout.js`. GA4 is set up inside the GTM container. Consent Mode starts denied; `app/components/CookieConsent.js` is the banner and stores the answer in localStorage (`kds-cookie-consent`).
- `.next/` and generated `public/sitemap*.xml` are build output.
