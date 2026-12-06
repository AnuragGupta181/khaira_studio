# Redesign status

As of 2026-12-07. Committed and merged to `main` (`b15f15b`), deployed to Vercel production. The task list is in [plan.md](plan.md).

Every page of the site now runs on the design kit, and the company name reads "Khaira Digital Solutions" everywhere on the site.

## Pages

All pages pass the kit's layout checker (`check.mjs`) at 1440x900, 1024x768, 820x1180, 768x1024 and 390x844, unless noted. Copy lint and ESLint are clean on every page.

| Page | Route | Layout check |
| --- | --- | --- |
| Home, header, footer | `/` | Pass |
| About | `/about` | Pass at 1440; at 390 the tools section fills 48% of its screen (`sparse`) |
| Projects | `/projects` | Pass |
| Contact | `/contact` | Pass |
| Consultancy | `/consultancy` | Pass |
| Marketing | `/marketing` | Pass |
| Advertise | `/advertise` | Pass |
| Pricing | `/business/pricing` | Pass |
| Legal and support (10 pages) | `/legal/*`, `/help`, `/accessibility`, `/report-abuse` | No overflow at 320 px |

A separate audit of 14 pages from 320 to 1440 px found no sideways overflow. The phone action bar no longer covers the last lines of the legal pages. Responsive fixes are listed in [responsive.md](responsive.md).

Details of each page (files, hero, moment, pictures) are in [pages.md](pages.md).

## Content changes

- Removed: embedded hardware, ESP32, ARM firmware and IoT; Noida and any address; "senior software architects"; "high-ranking", "high-converting", "maximize ROI"; "Last updated" dates on service pages.
- Dropped as unverified: the old About stats (12+ years, 500+ codebases, 200+ clients).
- Pricing gives no prices: every package says "Price on request".
- Every main action is "Request a proposal" to `/#proposal`.

## Rename

The site never says "Khaira Studio" any more: page copy, titles, descriptions, Open Graph, JSON-LD, alt text, `app/icon.svg` and `public/share.jpg` all use "Khaira Digital Solutions". The header and footer show the brand mark beside a two-line name, "Khaira Digital Solutions" over "Private Limited".

Still showing the old name, by choice: the brag video in `brag-output/`, and the logo lockup SVGs in `brand/` (not used on the site).

## Finish gate

Only About has been through the finish gate (`gate.mjs`). It ended open with 12 FAILs after 3 rounds; no waivers were added for it.

| Finding | Width | Status |
| --- | --- | --- |
| `section-height` on `#team` (6 px over) | 1440 | Fixed after the gate |
| `collide`, `contrast` on the services photo | 390, 320 | Not seen in screenshots; likely false |
| `no-visual` on `#tools` | 1440, 390 | Open |
| `container-edges`, `row-lines` on the tool grid | 1440 | Open |
| `section-gaps` | 390 | Open |
| `photo-upscale` on the services photo | 390 | Open |
| `nav`: the two-line name breaks the one-bar header rule | 1440, 390 | Open; came with the rename |

The Contact page will need two waivers when gated: `copy-headings` on the FAQ questions and `no-visual` on the form section.

## Open questions

- [ ] Legal pages still mention media, voice-over and dubbing services. Keep or remove?
- [ ] Terms keep Noida as the court jurisdiction. Keep?
- [ ] The contact email is `admin@` in some places and `info@` in others. Which is right?
- [ ] On `/contact` the phone action bar sends visitors to the homepage form, not the form on the page. Point it at `#proposal` there?
- [ ] Projects reuses the homepage's `photo-chapters` moment. Deal it a different one?
- [ ] `app/components/ProjectCarouselCard.jsx` is unused. Delete it?
- [ ] The marketing photo shows part of an Apple logo at 768 px. Swap it?
- [ ] Keep the two-line name in the header, or one line to satisfy the gate's `nav` rule?
- [ ] Redo the brag video and the `brand/` lockups with the new name?
- [x] Commit the work on `redesign-homepage`? Done: merged to `main` and deployed (2026-12-07).
