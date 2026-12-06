"""Build the Khaira Digital Solutions Pixel K brand files into <repo>/brand/."""
import json, subprocess, sys, pathlib

REPO = pathlib.Path(sys.argv[1])
OUT = REPO / "brand"
FONT = str(REPO / "brand/source/SchibstedGrotesk.ttf")
T2P = str(pathlib.Path(__file__).with_name("text2path.py"))
OUT.mkdir(exist_ok=True)

NAVY, BLUE, WHITE, SKY = "#0b1f3a", "#1d4ed8", "#ffffff", "#60a5fa"

# Pixel K on a 256 grid: vector stem and 45-degree arm, the leg resolved into two pixels.
STEM_ARM = "M22 28h42v200H22zM76 128 176 28h58L134 128z"
PIXELS = "M130 136h46v46h-46zM188 182h46v46h-46z"
# Small-size cut (32 px and below): heavier stem and arm, one larger pixel so the gap never closes.
SMALL_STEM_ARM = "M24 28h44v200H24zM80 124 176 28h62L142 124z"
SMALL_PIXELS = "M146 140h88v88h-88z"


def text(s, wght, size, track):
    r = subprocess.run([sys.executable, T2P, FONT, str(wght), str(size), str(track), s], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def svg(vb, body, title="Khaira Digital Solutions"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'


def mark(c1, c2, small=False, tx=0, ty=0, scale=1):
    a, p = (SMALL_STEM_ARM, SMALL_PIXELS) if small else (STEM_ARM, PIXELS)
    return f'<g transform="translate({tx} {ty}) scale({scale})"><path fill="{c1}" d="{a}"/><path fill="{c2}" d="{p}"/></g>'


# Colour schemes: name -> (stem/arm and words, pixels, background or None)
SCHEMES = {
    "color": (NAVY, BLUE, None),
    "navy": (NAVY, NAVY, None),
    "black": ("#000000", "#000000", None),
    "white": (WHITE, WHITE, None),
    "reversed": (WHITE, SKY, None),
}

# Symbol
for name, (c1, c2, _) in SCHEMES.items():
    (OUT / f"khaira-symbol-{name}.svg").write_text(svg("0 0 256 256", mark(c1, c2)))
(OUT / "khaira-symbol-small.svg").write_text(svg("0 0 256 256", mark(NAVY, BLUE, small=True)))

# App icon: white Pixel K on a navy tile, sky pixels
tile = f'<rect width="256" height="256" rx="56" fill="{NAVY}"/>'
(OUT / "khaira-app-icon.svg").write_text(svg("0 0 256 256", tile + mark(WHITE, SKY, small=True, tx=40, ty=40, scale=0.6875)))

# Horizontal lockup: symbol cap height (200) matches the word cap height.
name_t = text("Khaira Digital Solutions", 600, 200 / 0.703125, -6)  # cap 1440/2048 = 0.703125
gap = 72
W = 256 + gap + name_t["width"] + 8
h_body = lambda c1, c2: mark(c1, c2) + f'<path fill="{c1}" transform="translate({256 + gap} 228)" d="{name_t["d"]}"/>'
for name, (c1, c2, _) in SCHEMES.items():
    (OUT / f"khaira-lockup-horizontal-{name}.svg").write_text(svg(f"0 0 {W:.0f} 256", h_body(c1, c2)))

# Stacked lockup: symbol above, name centred below.
SW = max(256, name_t["width"]) + 16
sname_t = text("Khaira Digital Solutions", 600, 96 / 0.703125, -4)
SW = sname_t["width"] + 16
sh = 256 + 64 + 96
s_body = lambda c1, c2: mark(c1, c2, tx=(SW - 256) / 2) + f'<path fill="{c1}" transform="translate(8 {sh})" d="{sname_t["d"]}"/>'
for name, (c1, c2, _) in SCHEMES.items():
    (OUT / f"khaira-lockup-stacked-{name}.svg").write_text(svg(f"0 0 {SW:.0f} {sh + 8}", s_body(c1, c2)))

# Legal lockup: horizontal lockup with the company's legal name on a second line.
legal_t = text("PRIVATE LIMITED", 500, 36 / 0.703125, 6)
nm = text("Khaira Digital Solutions", 600, 120 / 0.703125, -4)
LW = 256 + gap + max(nm["width"], legal_t["width"]) + 8
l_body = lambda c1, c2: (mark(c1, c2)
    + f'<path fill="{c1}" transform="translate({256 + gap} 148)" d="{nm["d"]}"/>'
    + f'<path fill="{c2 if c2 != SKY else c1}" transform="translate({256 + gap + 4} 228)" d="{legal_t["d"]}"/>')
for name, (c1, c2, _) in SCHEMES.items():
    (OUT / f"khaira-lockup-legal-{name}.svg").write_text(svg(f"0 0 {LW:.0f} 256", l_body(c1, c2), "Khaira Digital Solutions Private Limited"))

print("ok", W, SW, LW)
