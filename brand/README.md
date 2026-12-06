# Khaira Digital Solutions logo

**Pixel K.** A vector stem and arm whose leg resolves into two pixels: code becomes product.
Brand name: Khaira Digital Solutions. Company: Khaira Digital Solutions Private Limited.

## Colours

| Name | HEX | RGB | Use |
|---|---|---|---|
| Navy | `#0b1f3a` | 11, 31, 58 | Stem, arm and words; dark grounds |
| Brand blue | `#1d4ed8` | 29, 78, 216 | Pixels on light grounds |
| Sky | `#60a5fa` | 96, 165, 250 | Pixels on navy or dark grounds |
| White | `#ffffff` | 255, 255, 255 | Stem, arm and words on dark grounds |

Type: Schibsted Grotesk SemiBold (600), SIL Open Font License. All words in the files are outlined paths.

## Files

| File | Use |
|---|---|
| `khaira-symbol-*.svg` | The symbol alone: `color`, `navy`, `black`, `white`, `reversed` (white + sky, for dark grounds) |
| `khaira-symbol-small.svg` | Small-size cut (32 px and below): heavier strokes, one pixel |
| `khaira-app-icon.svg` | Navy tile with the small cut; favicon, app icon, social avatar |
| `khaira-lockup-horizontal-*.svg` | Symbol + "Khaira Digital Solutions" side by side. The default lockup |
| `khaira-lockup-stacked-*.svg` | Symbol above the name, for square spaces |
| `khaira-lockup-legal-*.svg` | Name with "Private Limited" below, as on the site header: invoices, contracts, letterheads |
| `png/` | Symbol and app icon PNGs at 512 and 1024 px |
| `source/` | Build script, text-to-path helper and font. `python3 brand/source/build_brand.py .` from the repo root rebuilds every SVG |
| `concepts/` | The three concepts that were compared (A Open K, B Tile K, C Pixel K) |

On the website: `app/components/BrandMark.js` with the two-line name "Khaira Digital Solutions / Private Limited" (header and footer), `app/icon.svg`, `app/favicon.ico`,
`app/apple-icon.png`, and `public/brand/` (JSON-LD logo and web copies).

## Rules

- **Clear space:** keep one pixel square (46 units of the 256 grid, about 18% of the symbol height) empty on every side.
- **Minimum size:** symbol 20 px on screen (below that use `khaira-symbol-small.svg` or the app icon); horizontal lockup 160 px wide; legal lockup 200 px wide.
- **Grounds:** `color` on white and light grey; `reversed` or `white` on navy and dark photos; `black` or `navy` for one-colour print.
- **Do not:** recolour the pixels in any other colour, move or add pixels, rotate or skew the mark, put the brand blue pixels on navy (too little contrast; use sky), add shadows or gradients, or retype the name in another font.
