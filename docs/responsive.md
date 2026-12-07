# Responsive rules

How the site behaves from a 320px phone to a 1440px laptop, and the fixes made to keep it that way.

## Breakpoints (from the design kit)

| Range | Device | Notes |
| --- | --- | --- |
| up to 639px | phone | action bar at the foot, one column |
| 640 to 1023px | tablet | header keeps its button, photo hero stacks |
| 1024 to 1279px | small laptop | nav links in the bar, word box is half the screen |
| 1280px and up | laptop and desktop | full layout |

## Font sizes

- Body text, lists, buttons, inputs and labels use fixed sizes from the kit (16 to 20px). They do not shrink on phones.
- Headings are fluid (kit tokens): the h1 runs from about 32 to 43px on a phone up to 78px at 1440. This keeps long words whole.
- Never set a raw `px` font size on a page. Use the kit tokens (`--t-*`).

## Fixes made (December 2026)

| Problem | Where | Fix |
| --- | --- | --- |
| Empty band under the hero buttons on phone and tablet | homepage and consultancy photo hero | `app/globals.css`: below 1024px the photo hero is `height: auto` with a shorter photo, so it ends with its words |
| Empty bands between sections and stretched imagery on phones | marketing pages and shared footer | Through 639px, sections and footer follow their content. Stacked photo frames use 3:2, illustration frames use 1:1, and film hero images sit above their copy at their own aspect ratio |
| "Architectur-e" split mid-word at 1024 to 1279px | consultancy hero h1 | `app/globals.css`: h1 is `min(var(--ly-h1-xl), 4.6vw)` in that range |
| Phone action bar covered the last lines of legal pages | `app/components/legal.css` | `.legal` bottom padding adds `var(--bar)` |
| Red dashed box on /credits | `app/credits/page.js` | The kit's placeholder checker flags the phrase "drawn in code". The copy now reads "our own, drawn by". Avoid that phrase in page text |
| "Privacy" hung beside the copyright on phones | `SiteFooter.js` | Copyright and legal links are separate spans (`footer__fine`); on a phone the links take their own line |

## How to check a page

1. Run the dev server (`pnpm dev`) and open the page at 320, 390, 768, 1024, 1280 and 1440 wide.
2. Look for: sideways scroll, text cut off, words split mid-word, empty bands, anything under the phone action bar.
3. Quick script check: in the browser console, `document.documentElement.scrollWidth > document.documentElement.clientWidth` must be `false`.
4. Put fixes in page CSS or in the end of `app/globals.css`. Do not edit `public/assets/` (vendored kit).

## Last audit

The mobile spacing change was checked on all 19 public pages at 320, 377, 639 and 1440 px. There was no horizontal overflow after the change, and the measured desktop section and media dimensions matched the baseline.

For changes to phone spacing, compare the bottom of each section's visible content with the next heading. Check anchor links against the fixed header and keep the footer's action bar clearance. Live scroll chapters size their own stages.
