# Repository Guidelines

## Project Structure

This is the Khaira Digital Solutions marketing site, built with Next.js 15 App Router, React 19, and Tailwind CSS v4. Read `docs/plan.md` for current work and `CLAUDE.md` for architecture.

- `app/` contains routes, metadata, and route-specific CSS. Shared components live in `app/components/`. The API routes under `app/api/` are stubs.
- `lib/site.js` holds shared company details, homepage copy, service and product data, and FAQ entries.
- `public/` serves static assets, including illustrations in `public/art/` and product screens in `public/products/`. Brand source files live in `brand/`. Keep the vendored design kit in `public/assets/` intact.

## Development Commands

Run these commands from the repository root.

- `pnpm install --frozen-lockfile` installs dependencies from the committed lockfile.
- `pnpm dev` starts Turbopack at `http://localhost:3000`. Run one server at a time because instances share `.next/`.
- `pnpm lint` runs the Next.js Core Web Vitals ESLint checks.
- `pnpm build` creates the production build. `pnpm postbuild` runs the sitemap generator if your pnpm configuration skips lifecycle hooks.
- `pnpm start` serves the completed production build locally.

## Coding Style

Use JavaScript and JSX with two-space indentation. Use PascalCase for component files such as `SiteHeader.js`, kebab-case for route segments, and Next.js filenames such as `page.js`. Use `@/` for root-relative imports. Keep page styles beside their routes and preserve the CSS layer order in `app/globals.css`. Update `app/sitemap.js` when adding or renaming a public route.

## Testing and Verification

The repository has no automated test runner or coverage threshold. Run lint and build before opening a PR. For UI changes, check the affected routes on mobile and desktop, including keyboard interaction and horizontal overflow. See `docs/checks.md` for layout and copy checks.

## Commits and Pull Requests

Recent commits use short, action-led subjects such as “Add homepage film section with a new 22-second video”. For PRs, summarize what changed and why, link the relevant issue when available, and list the checks you ran. Include mobile and desktop screenshots for visible changes.
