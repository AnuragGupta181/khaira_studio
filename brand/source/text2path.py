"""Turn a line of text into one SVG path: text2path.py FONT WGHT SIZE TRACKING TEXT -> prints 'd width capHeight'."""
import sys, json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

font_path, wght, size, tracking, text = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
f = instantiateVariableFont(TTFont(font_path), {"wght": wght})
gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f["hmtx"]
upm = f["head"].unitsPerEm
s = size / upm
kern = {}
pen = SVGPathPen(gs, ntos=lambda v: ("%.2f" % v).rstrip("0").rstrip("."))
x = 0.0
for i, ch in enumerate(text):
    g = cmap[ord(ch)]
    tp = TransformPen(pen, (s, 0, 0, -s, x, 0))  # baseline at y=0, y up -> down
    gs[g].draw(tp)
    x += hmtx[g][0] * s + (tracking if i < len(text) - 1 else 0)
cap = f["OS/2"].sCapHeight * s
print(json.dumps({"d": pen.getCommands(), "width": round(x, 2), "cap": round(cap, 2)}))
