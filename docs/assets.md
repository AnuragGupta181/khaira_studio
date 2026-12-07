# Assets

## Illustrations (`public/art/`)

Drawn in code with the anidoodle skill, in one isometric style: white page, navy ink, one brand blue (`#1d4ed8`). The source lives outside this repo, in the sibling project `../khaira-art`.

| File | Source in `../khaira-art/src/canvas-core/` | Shows | Used on |
| --- | --- | --- | --- |
| `ai.webp` | `ai.ts` | AI services scene | Home |
| `approach.webm`, `approach.mp4`, `approach-poster.webp` | `approach.ts` | Process loop (poster = reduced-motion still) | Home |
| `questions.webp` | `questions.ts` | FAQ scene | Home, Contact |
| `contact.webp` | `contact.ts` | Letterbox | Home, Contact |
| `about.webp` | `about.ts` | Three desks linked to one shared board | About |
| `projects.webp` | `projects.ts` | Browser window, tablet and phone shop on one pad | Projects |
| `consultancy.webp` | `consultancy.ts` | App, API, database and model blocks, a review checklist | Consultancy |
| `marketing.webp` | `marketing.ts` | Search results, a social post on a phone, rising bars | Marketing |

In page copy, do not describe them as "drawn in code": the kit's placeholder checker flags that phrase and outlines the text in red. Say "our own, drawn by Khaira Digital Solutions".

Shared parts are in `khairaKit.ts`. Each still needs a host file, `src/hosts/page-<name>.ts`.

Render and convert, from `../khaira-art`:

```bash
node tools/still.mjs about --frame 0 --out out/about.png --scale 2
ffmpeg -i out/about.png -c:v libwebp -quality 88 ../khaira-studio/public/art/about.webp
node tools/render.mjs approach --out out/approach.mp4
```

`still.mjs` renders one frame at twice the size; `ffmpeg` converts it to WebP at quality 88 (1800x1200 for page stills).

## Photographs (`public/assets/img/`)

Licensed Wikimedia Commons stand-ins. Licences are in `credits.json` and listed on `/credits`. Each id has a 1280px file plus 500 and 960 px sizes for `srcSet`.

| Id | Shows | Used on |
| --- | --- | --- |
| f61740057 | (homepage hero) | Home |
| f62049414 | Code on a monitor | Home, Contact, Advertise, Pricing |
| f36476412 | Planning board | Home process, Contact, Consultancy hero (extra 1920, 1280, 780x975 sizes), Pricing |
| f102159114 | Laptop with code | Home process, About, Contact, Advertise, Pricing |
| f61684225 | Laptop on a desk | Home process, Marketing |
| f200926909 | Woman on a video call | Home process, About, Contact, Advertise, Pricing |

Rules:

- No hardware photos (servers, chips, boards): the company sells software.
- A new photo goes into `credits.json` and the `USED` set in `app/credits/page.js` (or a `PROCESS` entry in `lib/site.js`).
- Show a source at least as wide as the frame on screen; the gate flags `photo-upscale` otherwise.

## Product screens

The client's own screens. Originals are in `public/cityweaver/` and `public/teaching/`; 1280px WebP copies used by the pages are in `public/products/` (CityWeaver, Write Here, GroLo). Each product's `screens` list is in `lib/site.js`.

## Icons

- **Service icons** (`public/icons/`): Icons8 Fluent PNGs at 96 px, one pack only, no emoji. Each service in `lib/site.js` names its `icon`. Keep "Icons by Icons8" in the footer and on `/credits`.
- **Tool marks** (`public/assets/icons/<id>.svg`): the tools' own logos (Python, Llama, Next.js, AWS and so on), from the `TOOLS` list in `lib/site.js`.

## Brand

- Symbol: the Pixel K, `app/components/BrandMark.js`. Its pixels use `--p-accent`, a lighter blue on dark grounds.
- Name: "Khaira Digital Solutions" over "Private Limited" (`.brand-name` in `app/globals.css`). Never "Khaira Studio".
- Favicons: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`. JSON-LD logo: `public/brand/khaira-logo-512.png`.
- Share image: `public/share.jpg`, the homepage hero tile at 1440x900.
- Source files and rules: `brand/README.md`; rebuild with `python3 brand/source/build_brand.py .`. The lockup SVGs there still draw the old wordmark.

## Homepage film

- Files: `public/video/khaira-film.mp4` (1920x1080, 30 fps, 21.6 s, about 2 MB) and `khaira-film.jpg` (poster, also frame 0 of the video).
- Used in the `#film` section of `app/page.js` (click to play, `preload="none"`, no autoplay). Styles at the end of `app/home.css`.
- Source: `brag-output/work/` (git-ignored; keep a local copy): `video.html` draws every frame from time, `music.py` makes `music.wav`, `manim/pipeline.py` is scene 2.
- Re-render: `CHROME_PROFILE=<temp folder outside the repo> node capture.mjs <out> all`, then `ffmpeg -framerate 30 -i <out>/%04d.png -i music.wav -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -movflags +faststart -shortest khaira-film.mp4`. Copy frame 75 over frame 0 first so the poster is the idle thumbnail.
- Name rule: the film says "Khaira Digital Solutions", never "Khaira Studio".
