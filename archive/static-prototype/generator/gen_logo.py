"""Rebuild the MVJC logo as crisp SVG.

Geometry of the mark and the text positions are measured from the supplied
1600x533 'Mvjc logo.jpg'. Text is Montserrat converted to outlines, so the
SVGs do not depend on any installed font.
"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

VF = os.path.join(HERE, "fonts", "Montserrat.ttf")
_cache = {}
def font(wght):
    if wght not in _cache:
        _cache[wght] = instantiateVariableFont(TTFont(VF), {"wght": wght})
    return _cache[wght]

NAVY = "#112138"
SLATE = "#3B4859"
TEAL_LINE = "#2E9481"

def text_path(s, wght, size, x, baseline, tracking=0.0, target_width=None):
    """Return (svg path d, ink width). Tracking is in px between glyphs.
    If target_width is given, tracking is solved so the ink spans that width."""
    f = font(wght)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    hmtx = f["hmtx"]
    upm = f["head"].unitsPerEm
    sc = size / upm
    names = [cmap[ord(ch)] for ch in s]

    def layout(tr):
        pos = []
        cx = 0.0
        for n in names:
            pos.append(cx)
            cx += hmtx[n][0] * sc + tr
        return pos

    def ink(pos):
        lo, hi = None, None
        for n, p in zip(names, pos):
            bp = BoundsPen(gs)
            gs[n].draw(bp)
            if bp.bounds is None:
                continue
            a = p + bp.bounds[0] * sc
            b = p + bp.bounds[2] * sc
            lo = a if lo is None else min(lo, a)
            hi = b if hi is None else max(hi, b)
        return lo, hi

    if target_width is not None:
        pos0 = layout(0)
        lo, hi = ink(pos0)
        gaps = len(names) - 1
        tracking = (target_width - (hi - lo)) / gaps if gaps else 0
    pos = layout(tracking)
    lo, hi = ink(pos)
    d = []
    for n, p in zip(names, pos):
        pen = SVGPathPen(gs, ntos=lambda v: ("%.2f" % v).rstrip("0").rstrip("."))
        # move ink start to x, flip y
        tp = TransformPen(pen, (sc, 0, 0, -sc, x - lo + p, baseline))
        gs[n].draw(tp)
        cmd = pen.getCommands()
        if cmd:
            d.append(cmd)
    return " ".join(d), hi - lo

# ---------- the mark (clean geometry, measured from the JPG) ----------
# Local units: mark spans x 0..289, y 0..229 (JPG x 208..497, y 122..351).
S = 0.8333  # slope of the teal stripe
LEFT = [(0, 11), (139.0, 113.0), (102.4, 143.5), (50, 105), (50, 191), (0, 226)]
# Right navy block, its top edge parallel to the stripe.
RIGHT = [(239, 121.7), (289, 80), (289, 226), (239, 191)]
STRIPE = [(97, 162), (289, 2), (289, 66), (97, 226)]

def poly(pts, dx=0, dy=0, k=1.0):
    return "M" + " L".join("%.2f %.2f" % (dx + x * k, dy + y * k) for x, y in pts) + " Z"

def mark_svg_parts(dx, dy, k, navy, gid):
    grad = (
        f'<linearGradient id="{gid}" x1="{dx + 97*k:.2f}" y1="{dy + 226*k:.2f}" '
        f'x2="{dx + 289*k:.2f}" y2="{dy + 0*k:.2f}" gradientUnits="userSpaceOnUse">'
        '<stop offset="0" stop-color="#1A7468"/>'
        '<stop offset="0.5" stop-color="#1F9384"/>'
        '<stop offset="1" stop-color="#22806F"/>'
        "</linearGradient>"
    )
    body = (
        f'<path fill="{navy}" d="{poly(LEFT, dx, dy, k)} {poly(RIGHT, dx, dy, k)}"/>'
        f'<path fill="url(#{gid})" d="{poly(STRIPE, dx, dy, k)}"/>'
    )
    return grad, body

def write(name, w, h, defs, body, title):
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" '
        f'role="img" aria-labelledby="t"><title id="t">{title}</title>'
        f"<defs>{defs}</defs>{body}</svg>\n"
    )
    with open(os.path.join(OUT, name), "w") as fh:
        fh.write(svg)
    print("wrote", name, len(svg), "bytes")

def full_logo(navy, slate, line, name, gid):
    # Same layout as the JPG, cropped to 1300x340 around the artwork.
    ox, oy = -150, -100  # crop offset from JPG coordinates
    defs, body = mark_svg_parts(208 + ox, 122 + oy, 1.0, navy, gid)
    parts = [body]
    parts.append(f'<rect x="{564+ox}" y="{122+oy}" width="3.5" height="226" fill="{navy}"/>')
    d, _ = text_path("MVJC", 700, 208, 631 + ox, 272 + oy, target_width=634)
    parts.append(f'<path fill="{navy}" d="{d}"/>')
    d, _ = text_path("CONSULTANCY & LEGALS", 500, 50, 632 + ox, 340 + oy, target_width=806)
    parts.append(f'<path fill="{slate}" d="{d}"/>')
    d, _ = text_path("FROM BUSINESS FORMATION TO BUSINESS GROWTH", 500, 30, 272 + ox, 422 + oy, target_width=1053)
    parts.append(f'<path fill="{slate}" d="{d}"/>')
    parts.append(f'<rect x="{171+ox}" y="{411+oy}" width="79" height="3" fill="{line}"/>')
    parts.append(f'<rect x="{1355+ox}" y="{411+oy}" width="81" height="3" fill="{line}"/>')
    write(name, 1300, 340, defs, "".join(parts), "MVJC Consultancy &amp; Legals")

def header_logo(navy, slate, name, gid):
    # Compact lock-up for the site header: mark | MVJC / CONSULTANCY & LEGALS
    defs, body = mark_svg_parts(0, 0, 1.0, navy, gid)
    parts = [body]
    parts.append(f'<rect x="337" y="0" width="4" height="229" fill="{navy}"/>')
    d, w1 = text_path("MVJC", 700, 172, 392, 121, target_width=524)
    parts.append(f'<path fill="{navy}" d="{d}"/>')
    d, w2 = text_path("CONSULTANCY & LEGALS", 500, 62, 393, 226, target_width=990)
    parts.append(f'<path fill="{slate}" d="{d}"/>')
    write(name, 392 + 994, 229, defs, "".join(parts), "MVJC Consultancy &amp; Legals")

def mark_only(navy, name, gid, pad=0, bg=None):
    k = 1.0
    w, h = 289 + 2 * pad, 229 + 2 * pad
    defs, body = mark_svg_parts(pad, pad, k, navy, gid)
    if bg:
        body = f'<rect width="{w}" height="{h}" rx="{w*0.18:.0f}" fill="{bg}"/>' + body
    write(name, w, h, defs, body, "MVJC")

full_logo(NAVY, SLATE, TEAL_LINE, "mvjc-logo.svg", "g1")
full_logo("#FFFFFF", "#C9D3DE", "#3FB39C", "mvjc-logo-white.svg", "g2")
header_logo(NAVY, SLATE, "mvjc-logo-header.svg", "g3")
header_logo("#FFFFFF", "#C9D3DE", "mvjc-logo-header-white.svg", "g4")
mark_only(NAVY, "mvjc-mark.svg", "g5")
mark_only(NAVY, "favicon.svg", "g6", pad=40, bg="#FFFFFF")
