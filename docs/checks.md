# Checks

The design kit's checks come from the design-taste-frontend skill at `~/.claude/skills/design-taste-frontend` (`<skill>` below). Run them from the repo root, against the dev server on http://localhost:3000.

## Before you run anything

- Run one dev server only (`pnpm dev`). A second one shares `.next/` and both return 500s.
- If the server serves stale CSS, stop it, delete `.next/` and start it again.
- Give every check its own Chrome profile in the system temp folder (or in `.taste-skill/`), never elsewhere in the repo: a profile in the repo leaves socket files that crash Turbopack and Tailwind (`os error 6`).
- Run the checks one at a time, in the foreground.

## Layout checker

```bash
node <skill>/assets/layout/check.mjs --url http://localhost:3000/about --profile /tmp/chrome-check
```

Checks heights, edges, hero lines, overflow and collisions at 1440x900, 1024x768, 820x1180, 768x1024 and 390x844. Pass `--sizes 1440x900` to check one size. The goal is "no findings" at every size.

## Copy lint

```bash
node <skill>/scripts/copy-lint.mjs app/about/page.js --kind service
```

Checks headings, buttons, claims and banned words. The goal is 0 FAIL and 0 WARN.

## ESLint

```bash
pnpm lint
```

## Screenshots

```bash
node <skill>/scripts/shoot.mjs --url http://localhost:3000/about --w 390 --h 844 --out /tmp/about390.png --tiles /tmp/about390-tiles --profile /tmp/chrome-shoot
```

Takes a full-page shot plus one tile per screen of each section. Do not use a tall browser window instead: the kit sizes the hero to the window, so the shot comes out wrong.

## Finish gate

The gate runs every check in a real browser and blocks until the page passes. It is armed for one page at a time (`.taste-skill/gate.json`); arming another page replaces the current state.

```bash
node <skill>/scripts/gate.mjs --start http://localhost:3000/about --kind service --category "AI and software engineering services" --primary "Request a proposal"
node <skill>/scripts/gate.mjs --profile /tmp/chrome-gate
```

- The first command arms the gate; the second runs a round. Fix what it lists and run again.
- It allows 3 rounds. After that it prints `GATE: OPEN` with the remaining FAILs: report them, do not keep fixing.
- WARN lines do not block.

## Waivers

Waivers live in `.taste-skill/waivers.json`: 5 at most, one finding each, each with a reason.

```json
{
  "check": "copy-headings",
  "target": "<the selector the gate printed>",
  "reason": "Why this finding is correct for this page."
}
```

A waiver that matches no open finding is ignored and the gate says so.

## Placeholder checker

The kit outlines text it reads as a placeholder with a red dashed box on the live page. The phrase "drawn in code" trips it; write "our own, drawn by Khaira Digital Solutions" instead.

## Dealing a page's parts

New pages deal their hero and moment instead of picking by taste:

```bash
node <skill>/assets/layout/deal.mjs --type service --has photo --history .taste-skill/layout-history.json
node <skill>/scripts/moments.mjs pick --page service --count 1 --fits section,statement --photo --history .taste-skill/history.json
```

The history files keep pages from repeating the same deal.
