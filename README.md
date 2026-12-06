# Khaira Studio website

Marketing site for Khaira Studio (Khaira Digital Solutions Private Limited), live at https://khairadigitalsolutions.com. Next.js 15 App Router, React 19, Tailwind CSS v4, pnpm.

## Run it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build   # production build, then next-sitemap
```

## Where things are

| Path | What |
|---|---|
| `app/page.js`, `app/home.css` | Homepage, built on the design kit |
| `app/components/` | Site header, footer and the product screen carousel |
| `lib/site.js` | All homepage copy: services, products, process, FAQ, footer |
| `public/assets/` | Vendored design kit (CSS/JS). Do not edit |
| `public/art/` | Code-drawn illustrations (source in `../khaira-art`) |
| `public/icons/` | Icons8 Fluent service icons |
| `public/products/` | Product screens shown in the carousels |
| `public/assets/img/` | Licensed stand-in photographs, credited on `/credits` |

See `CLAUDE.md` for architecture notes and known gotchas.
