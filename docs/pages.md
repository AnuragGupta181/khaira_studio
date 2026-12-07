# Pages

Every page is a server component on the design kit. Its top comment records the dealt hero and moment; its CSS file sits beside it. Copy comes from `lib/site.js` where the data exists there.

## Page list

| Route | Files | Hero | Moment | Pictures |
| --- | --- | --- | --- | --- |
| `/` | `app/page.js`, `app/home.css`, `app/components/ProductCarousel.js` | Dealt for the homepage | `photo-chapters`, `word-highlight` | Photos, `art/ai`, `art/approach` loop, product screens |
| `/about` | `app/about/page.js`, `about.css`, `layout.js` | split | `picture-develops` in `#team` | `art/about.webp`; photos f200926909, f102159114; tool marks |
| `/projects` | `app/projects/page.js`, `projects.css`, `layout.js` | film (still, no play control) | `photo-chapters` in `#products` | `art/projects.webp`; product screens in carousels |
| `/contact` | `app/contact/page.js`, `contact.css` | film (still photo) | `pinned-chapters` in `#steps` | Photos f102159114, f200926909, f36476412, f62049414; `art/contact.webp`, `art/questions.webp` |
| `/consultancy` | `app/consultancy/page.js`, `consultancy.css` | photo | `word-highlight` in `#review` | Photo f36476412; `art/consultancy.webp`; tool marks |
| `/marketing` | `app/marketing/page.js`, `marketing.css` | split | `picture-develops` in `#services` | `art/marketing.webp`; photo f61684225 |
| `/advertise` | `app/advertise/page.js`, `advertise.css` | split | `pinned-chapters` in `#growth` | Photos f102159114, f200926909, f62049414; `products/cityweaver-1.webp` |
| `/business/pricing` | `app/business/pricing/page.js`, `pricing.css` | film (still photo) | `photo-chapters` in `#packages` | Photos f62049414, f36476412, f102159114, f200926909 |
| `/legal/*`, `/help`, `/accessibility`, `/report-abuse` | each `page.js`, shared `app/components/LegalPageLayout.js` and `legal.css` | Short text header | None | None |
| `/credits` | `app/credits/page.js` | Plain | None | Lists photo licences |

Marketing is for any business (ads, search, content, brand design). Advertise is growth work for software products (demos and docs, B2B campaigns, technical content). Keep the two apart.

`LegalPageLayout` takes `{ title, subtitle, lastUpdated, sections }`. Its table of contents is a list on phones and a left column from 1024 px, never sticky.

## Page rules

- `main id="top"`, then `main > section`, each with one `.wrap` and its h2 first.
- Each section is exactly one or two screens tall at 1440x900. Phone heights are set inline with `style={{ "--hm": 2 }}`.
- One hero entrance (`data-enter`) and one dealt moment per page; two on a long page.
- Links are plain `<a>`, never `next/link`: the kit scripts bind on page load. Disable `@next/next/no-html-link-for-pages` at the top of the file, with the reason.
- `<img>` is used on purpose; disable `@next/next/no-img-element` the same way.
- Do not edit the kit files in `public/assets/`. Put fixes in the page CSS file.
- The split hero's h1 is wide in Schibsted Grotesk: set `.hero--split { --ly-h1: var(--ly-h1-col); }` in the page CSS when it runs past three lines.

## Adding a page

1. Deal the hero and the moment with the skill's dealers (see [checks.md](checks.md)) and write them in the page's top comment.
2. Create `app/<route>/page.js` with `export const metadata` (title, description, `alternates.canonical`) and `app/<route>/<name>.css`.
3. If the dealt moment's folder is missing from `public/assets/moments/`, copy it whole from the skill's `assets/moments/<id>/`, without `demo.html`.
4. Add `@source not "./<route>";` to `app/globals.css`, or Tailwind will generate utilities that break the kit grid.
5. Add the route to the `routes` array in `app/sitemap.js`.
6. Using a photo not on the site yet: add its id to the `USED` set in `app/credits/page.js` (or to a `PROCESS` entry in `lib/site.js`).
7. Run the layout checker at all five sizes, then copy lint and `pnpm lint`.

## Homepage `#film`

A one-screen section right after the hero: heading plus a 16:9 video (`public/video/khaira-film.mp4`). It adds no moment. Checked at 390, 768, 1024 and 1440 px: no overflow, exactly one screen tall.
