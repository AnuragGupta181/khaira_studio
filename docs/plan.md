# Plan

Live task list for the Khaira Digital Solutions website. Every agent and person reads this before starting and updates it as work moves.

Last updated: 2026-12-07 (after deploy of `b15f15b`).

## Rules for agents (read first)

- Before you start a task, write your session name next to it under **In progress** and tell the other sessions which files you will touch.
- Tick `[x]` a line only when the work is done and checked. Add the date and the commit.
- Tick only your own lines. If another line looks wrong, message its owner.
- Keep this file and the other docs in `docs/` current in the same commit as the work.
- One dev server only (`pnpm dev` on :3000). A second one shares `.next/` and both return 500s.
- Do not edit `public/assets/` (vendored kit). Put fixes in page CSS or at the end of `app/globals.css`.
- Do not edit `CLAUDE.md` unless the user asks.
- Never write "Khaira Studio". The name is "Khaira Digital Solutions".

## Done

### Redesign
- [x] Homepage, header and footer on the design kit (2026-12, `d7032b6`)
- [x] Illustrations, icons, product carousels; hardware and Noida removed (`89283d8`)
- [x] Pixel K brand mark, favicon, apple icon, JSON-LD logo (`4554e23`)
- [x] Inner pages on the kit: about, projects, contact, consultancy, marketing, advertise, pricing (`b15f15b`)
- [x] Legal and support pages on one shared layout (`b15f15b`)
- [x] Rename to "Khaira Digital Solutions" in copy, metadata, alt text and icons (`b15f15b`)
- [x] Docs folder: README, redesign-status, pages, assets, checks, content-and-seo, responsive (`b15f15b`)

### Responsive and UI bugs
- [x] Empty band under the hero buttons on phone and tablet (home, consultancy) (`b15f15b`)
- [x] "Architecture" split mid-word at 1024 to 1279 px (`b15f15b`)
- [x] Phone action bar covered the last lines of legal pages (`b15f15b`)
- [x] Red dashed box on `/credits` (placeholder checker tripped by the phrase "drawn in code") (`b15f15b`)
- [x] Footer: "Privacy" hung beside the copyright on phones (`b15f15b`)
- [x] Audit of 14 pages at 320, 360, 390, 768, 1024, 1280, 1440 px: no sideways overflow, no clipped elements
- [x] Font rule: body text fixed size on every screen, only headings are fluid
- [x] Fix mobile section spacing and image sizing across public pages (2026-12-07, commit: Fix mobile spacing across public pages)

### Homepage video
- [x] New 22-second film (new name, Pixel K), `#film` section after the hero, click to play with poster; files in `public/video/` (2026-12-07)

### Release
- [x] ESLint clean, production build passes, all 21 routes return 200
- [x] Merged to `main`, pushed, Vercel production deploy READY (`b15f15b`)

## In progress

| Task | Owner (session) | Files | Started |
| --- | --- | --- | --- |
| (empty) | | | |

## Assigned to agents

Nothing is assigned. Past helpers (`khaira-studio-7b`: inner pages and docs) have finished and are closed.

## To do

### SEO
- [ ] Film: the closing scene shows `khairadigital.com`. If the real domain is `khairadigitalsolutions.com`, change `brag-output/work/video.html` and re-render (steps in `docs/assets.md`).
- [ ] Add `VideoObject` JSON-LD for the film once the domain is settled.
- [ ] Decide the real domain. Vercel serves `khairadigital.com` and `www.khairadigital.com`. `CLAUDE.md`, `lib/site.js` and the sitemap say `khairadigitalsolutions.com`, which did not resolve to Vercel when checked. Fix the domain in Vercel or the site URL in code, not both blindly.
- [ ] Put the site URL in one place. It is still hardcoded in `next-sitemap.config.cjs` and `app/robots.js` besides `lib/site.js` (`SITE_URL`).
- [ ] Keep the route list in `app/sitemap.js` in step with the pages (hand-maintained).
- [ ] Check every page has a unique title, description, canonical, Open Graph and Twitter card (see `docs/content-and-seo.md`).
- [ ] Check JSON-LD (`ProfessionalService` plus products) against the final domain and the legal name.
- [ ] Check image `alt` text on every page and `width`/`height` on every `img` (layout shift).
- [ ] Submit the sitemap in Google Search Console once the domain is settled.

### UI
- [ ] About `#tools` is too sparse at 390 px (48% of its screen). Needs the owner of `app/about/*`.
- [ ] Marketing photo shows part of an Apple logo at 768 px: swap the photo.
- [ ] Contact page: the phone action bar should point at the form on the page (`#proposal`), not the homepage.
- [ ] Delete the unused `app/components/ProjectCarouselCard.jsx` (needs a yes).
- [ ] Projects reuses the homepage `photo-chapters` moment: deal it a different one.
- [ ] Re-check the 1024 to 1279 px range on every photo hero after any hero change.
- [ ] Look at the live site on a real phone and tablet once (not only emulation).

### Finish gate
- [ ] Run `gate.mjs` on the pages other than About (home, contact, projects, consultancy, marketing, advertise, pricing). Only About has been through it.
- [ ] About gate findings still open: `no-visual` on `#tools`, `container-edges` and `row-lines` on the tool grid, `section-gaps` at 390, `photo-upscale` on the services photo, `nav` (the two-line name).
- [ ] Contact will need two waivers when gated: `copy-headings` on the FAQ and `no-visual` on the form section.

### Questions for the user (decide, then tick)
- [ ] Legal pages still mention media, voice-over and dubbing services. Keep or remove?
- [ ] Terms keep Noida as the court jurisdiction. Keep?
- [ ] Contact email: `admin@` or `info@`? Both appear.
- [ ] Keep the two-line name in the header, or one line to satisfy the gate?
- [ ] Redo the brag video and the `brand/` lockups with the new name?

## Notes

- The user's own SEO and small UI items from earlier chats are not all written down in the repo. Only the items above were found in the code and docs. Add the rest here as lines when the user lists them.
- Check commands and gate usage: `docs/checks.md`. Responsive rules: `docs/responsive.md`.
