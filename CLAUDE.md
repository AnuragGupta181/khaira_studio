# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website for Khaira Studio (Khaira Digital Solutions Private Limited), live at `https://khairadigitalsolutions.com`. It is a Next.js 15 App Router site (React 19, Tailwind CSS v4, JavaScript, no TypeScript config). There is no database and no test suite. The `/api/*` routes are stubs.

## Commands

Package manager is pnpm (`pnpm-lock.yaml`).

- `pnpm dev`: dev server with Turbopack on http://localhost:3000
- `pnpm build`: production build. `postbuild` then runs `next-sitemap` automatically.
- `pnpm start`: serve the production build
- `pnpm lint`: ESLint (`next/core-web-vitals`, flat config in `eslint.config.mjs`)

No test runner is configured.

## Architecture

The site is mid-migration: the homepage, header and footer use the new design kit; the inner pages (`about`, `projects`, `contact`, legal, etc.) are still the older Tailwind designs and get redesigned one by one.

- **Design kit (plain CSS/JS in `public/assets/`)**: copied from the design-taste-frontend skill. `system.css` holds tokens, grid, buttons, nav, footer and forms; `system.js`, `motion/motion.js` and `layout/layout.js` add the nav sheet, hover motion, form validation and the scroll moments (`moments/`). Treat these files as vendored: do not edit them; add page rules in a page CSS file (see `app/home.css`).
- **CSS layering is load-bearing.** `public/assets/kit.css` imports the kit into `@layer kit`, and `app/globals.css` declares the order `theme, base, kit, components, utilities`. The kit beats Tailwind's preflight, and Tailwind utilities still win on the old inner pages. Never redefine kit tokens (`--muted`, `--accent`, `--card`, `--ink`, `--line`) unlayered in `globals.css`: unlayered tokens override the kit and wash out text.
- **Root layout (`app/layout.js`)**: sets `<html data-type data-radius data-buttons data-motion>` (read by the kit), the palette block (`html:root` with `--p-*` tokens and the Schibsted Grotesk font from `next/font`), site metadata, JSON-LD (`ProfessionalService` + products), `SiteHeader`, `SiteFooter`, the phone action bar, and the kit scripts via `next/script` (`afterInteractive`, so they run after hydration).
- **Header and footer links are plain `<a>`, not `<Link>`, on purpose**: the kit scripts bind on page load, so jumps to the homepage must be full loads. Nav links use `/#section` so they work from any page.
- **Homepage (`app/page.js`) is a server component** with no React state; the kit scripts mutate its DOM after hydration. Each `main > section` is exactly one or two screens tall (the kit's rule); phone height overrides use `style={{ "--hm": 2 }}`.
- **Content lives in `lib/site.js`**: company facts, main action, AI and engineering services, tools, products, process steps, FAQ and footer columns. The homepage, header, footer, JSON-LD, credits page and sitemap all read from it. Edit copy there, not in the JSX.
- **Photos**: homepage photographs are licensed Wikimedia Commons stand-ins in `public/assets/img/` (licences in `credits.json`, listed on `/credits`). Product screenshots are the client's own (`public/cityweaver/`, `public/teaching/`).
- **Legal pages** (`app/legal/*`) all render through the shared `LegalPageLayout.js`.
- **Path alias**: `@/*` maps to the repo root (`jsconfig.json`).

## SEO: keep these in sync

Adding or renaming a page means updating the route list by hand in **`app/sitemap.js`** (hardcoded `routes` array). Sitemap is also generated at build by `next-sitemap` (`next-sitemap.config.cjs`) into `public/sitemap*.xml` and `public/robots.txt`, and `app/robots.js` exists too. The site URL lives in `lib/site.js` (`SITE_URL`) but is still hardcoded in `next-sitemap.config.cjs`.

## Gotchas

- Design-kit check scripts (screenshots, Chrome) must use a Chrome profile outside the project. A profile inside the repo leaves socket files that crash Turbopack and Tailwind's class scan (`os error 6`). `globals.css` excludes `.taste-skill/`, `shots/` and `public/assets/` from the Tailwind scan.
- Kit class names clash with Tailwind v4 utilities (`start-7` is `inset-inline-start`, `grid` is `display: grid` in the utilities layer). `globals.css` keeps kit files (`app/page.js`, `SiteHeader`, `SiteFooter`, `credits`) out of the Tailwind scan with `@source not`, and restates the kit's phone `display: flex` rule for `.grid.fill`. Add any new kit page to that list.
- If the dev server serves stale CSS after edits, stop it, delete `.next/` and start it again.
- `next.config.mjs` uses `images.domains`. Any new remote image host must be added there, or `next/image` will fail.
- `package.json` name is `finalpro` and the `description` / `main` fields are leftover boilerplate. Ignore them.
- `.next/` and generated `public/sitemap*.xml` are build output.
