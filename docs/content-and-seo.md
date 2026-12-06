# Content and SEO

How to change the words, photos and search data of the Khaira Digital Solutions site.

## Copy: `lib/site.js`

All homepage copy and company facts live here. The homepage, header, footer, JSON-LD, `/credits` and the sitemap
read from it. Edit text here, not in the JSX.

| Export | Holds |
|---|---|
| `SITE_URL` | `https://khairadigitalsolutions.com` |
| `COMPANY` | `brand`, `legalName`, `email`, `postal` (registered address, JSON-LD only) |
| `MAIN_ACTION` | The main button: "Request a proposal" → `/#proposal` |
| `AI_SERVICES`, `ENGINEERING_SERVICES` | `name`, `line`, `icon` (a file name in `public/icons/`) |
| `TOOLS` | Tools and platforms list |
| `PRODUCTS` | `name`, `title`, `line`, `stack`, `link`, `screens` (`src` + `alt`) |
| `PROCESS` | Process steps, each with a photo `img` |
| `FAQ` | Questions and answers |
| `FOOTER_COLUMNS` | Footer link columns |

Rules:

- The studio is a remote team. Never print Noida or any address on a page. `COMPANY.postal` is for JSON-LD only.
- No hardware photos (servers, chips, boards). The client sells software.
- Every image needs a real `alt` that says what is on screen.

## Images

| What | Where | Notes |
|---|---|---|
| Photos | `public/assets/img/` | Licensed Wikimedia Commons stand-ins. Licences in `credits.json` |
| Product screens | `public/products/` | 1280 px WebP. Originals in `public/cityweaver/`, `public/teaching/`, `public/grolo/` |
| Icons | `public/icons/` | Icons8 Fluent PNG, 96 px, one pack only |
| Illustrations | `public/art/` | Drawn in code, source in `../khaira-art` |
| Logo | `brand/`, `public/brand/` | See `brand/README.md` |

Adding or dropping a photo: update the `USED` set in `app/credits/page.js` so `/credits` lists exactly the
photos in use.

## SEO

### Page metadata

- Site defaults are in `app/layout.js` (`metadata`): title template `%s | Khaira Digital Solutions`, description,
  canonical, Open Graph, Twitter card, robots.
- Each inner page exports its own `metadata` (`title`, `description`). Set both when adding a page.
- Share image: `public/share.jpg` (1440×900, a homepage screenshot). Retake it when the hero or logo changes.

### Structured data (JSON-LD)

Built in `app/layout.js` from `lib/site.js`:

- `ProfessionalService`: the company, logo `public/brand/khaira-logo-512.png`, address, services catalogue.
- `SoftwareApplication`: one per product in `PRODUCTS`.
- `WebSite`: the site itself.

Changing services or products in `lib/site.js` updates the JSON-LD automatically. Check it with
Google's Rich Results Test after deploy.

### Sitemap and robots

| File | Role |
|---|---|
| `app/sitemap.js` | Route list, **hardcoded**. Add every new or renamed page to `routes` |
| `app/robots.js` | Robots rules and sitemap link |
| `next-sitemap.config.cjs` | Runs after `pnpm build`, writes `public/sitemap*.xml` and `public/robots.txt` |

- The site URL is in `lib/site.js` but still hardcoded in `next-sitemap.config.cjs` and `app/robots.js`.
  Change all three if the domain changes.
- Known issue: two systems make the same files (`app/sitemap.js` + `app/robots.js` and the `next-sitemap`
  output in `public/`). Keep one when convenient.

## Checklist: adding a page

1. Create `app/<route>/page.js` with `metadata` (`title`, `description`).
2. Add the route to `routes` in `app/sitemap.js`.
3. Add a link in `FOOTER_COLUMNS` (`lib/site.js`) if it belongs in the footer.
4. New photos: add to `USED` in `app/credits/page.js`.
5. `pnpm build` and check `/sitemap.xml`.
