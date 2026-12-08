"""Generate the MVJC Legal Consultancy logo (shield + pillar mark, Cinzel wordmark) as outlined SVGs."""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = Path(__file__).parent
OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)

GOLD = "#C9A46A"
BURGUNDY = "#4A1420"
INK = "#2A0C12"

_fonts = {}


def font(weight):
    if weight not in _fonts:
        f = TTFont(HERE / "fonts/Cinzel.ttf")
        _fonts[weight] = instancer.instantiateVariableFont(f, {"wght": weight})
    return _fonts[weight]


def text_path(s, weight, cap_h, tracking_em, x0=0.0, y_base=0.0):
    """Return (svg path d, width) for text s, scaled so capital height == cap_h."""
    f = font(weight)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upm = f["head"].unitsPerEm
    cap = f["OS/2"].sCapHeight or 0.7 * upm
    scale = cap_h / cap
    pen = SVGPathPen(gs)
    x = 0.0
    names = [cmap[ord(c)] for c in s]
    for i, n in enumerate(names):
        g = gs[n]
        tp = TransformPen(pen, (scale, 0, 0, -scale, x0 + x * scale, y_base))
        g.draw(tp)
        x += g.width
        if i < len(names) - 1:
            x += tracking_em * upm
    # visual width: drop right side bearing of last glyph
    bp = BoundsPen(gs)
    gs[names[-1]].draw(bp)
    last_adv = gs[names[-1]].width
    rsb = last_adv - (bp.bounds[2] if bp.bounds else last_adv)
    bp0 = BoundsPen(gs)
    gs[names[0]].draw(bp0)
    lsb = bp0.bounds[0] if bp0.bounds else 0
    width = (x - rsb - lsb) * scale
    return pen.getCommands(), width, lsb * scale


# ---------- the mark (drawn in a 200 x 240 box) ----------
SHIELD = (
    "M100 16 C122 30 150 34 178 28 L178 118 "
    "C178 168 146 204 100 226 C54 204 22 168 22 118 L22 28 C50 34 78 30 100 16 Z"
)


def mark(color):
    c = color
    parts = [
        f'<path d="{SHIELD}" fill="none" stroke="{c}" stroke-width="8" stroke-linejoin="round"/>',
        '<g transform="translate(100 122) scale(1.12) translate(-100 -122)">',
        # pediment (roof) of the pillar
        f'<path d="M100 56 L144 76 L56 76 Z" fill="{c}"/>',
        # abacus slab
        f'<rect x="58" y="81" width="84" height="8" fill="{c}"/>',
        # capital with scroll ends
        f'<path d="M66 93 H134 C134 99 129 101 125 101 H75 C71 101 66 99 66 93 Z" fill="{c}"/>',
        # three fluted shafts
        f'<rect x="74" y="106" width="10" height="56" fill="{c}"/>',
        f'<rect x="95" y="106" width="10" height="56" fill="{c}"/>',
        f'<rect x="116" y="106" width="10" height="56" fill="{c}"/>',
        # base steps
        f'<rect x="68" y="167" width="64" height="7" fill="{c}"/>',
        f'<rect x="60" y="178" width="80" height="7" fill="{c}"/>',
        "</g>",
    ]
    return "\n    ".join(parts)


def wordmark(color, x0, y_top, align="left", total_w=None):
    """MVJC over LEGAL CONSULTANCY, both lines the same width. Returns (svg, width, height)."""
    sub_cap = 26
    sub_d, sub_w, sub_lsb = text_path("LEGAL CONSULTANCY", 600, sub_cap, 0.16)
    # size MVJC (fixed tracking) so it spans the same width as the subtitle
    track = 0.10
    lo, hi = 20.0, 300.0
    for _ in range(40):
        mid = (lo + hi) / 2
        _, w, _ = text_path("MVJC", 700, mid, track)
        if w < sub_w:
            lo = mid
        else:
            hi = mid
    big_cap = lo
    # depth of the J descender below the baseline, at this size
    f = font(700); gs = f.getGlyphSet(); bp = BoundsPen(gs); gs[f.getBestCmap()[ord("J")]].draw(bp)
    desc = max(0.0, -bp.bounds[1]) * big_cap / (f["OS/2"].sCapHeight)
    big_base = y_top + big_cap
    rule_y = big_base + desc + 16
    sub_base = rule_y + 22 + sub_cap
    big_d, big_w, big_lsb = text_path("MVJC", 700, big_cap, track, x0, big_base)
    sub_d, sub_w, sub_lsb = text_path("LEGAL CONSULTANCY", 600, sub_cap, 0.16, x0, sub_base)
    w = max(big_w, sub_w)
    svg = f"""<g transform="translate({-big_lsb:.2f},0)"><path d="{big_d}" fill="{color}"/></g>
    <g transform="translate({-sub_lsb:.2f},0)"><path d="{sub_d}" fill="{color}"/></g>
    <rect x="{x0}" y="{rule_y - 1.5}" width="{w:.2f}" height="3" fill="{color}"/>"""
    return svg, w, sub_base - y_top


def svg_doc(w, h, body, bg=None):
    bg_rect = f'<rect width="100%" height="100%" fill="{bg}"/>' if bg else ""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">
  <title>MVJC Legal Consultancy</title>
  {bg_rect}
  {body}
</svg>
"""


def horizontal(color, bg=None):
    pad = 60
    mark_h = 240
    # text block vertically centred on the mark
    _, tw, th = wordmark(color, 0, 0)
    tx = pad + 200 + 48
    ty = pad + (mark_h - th) / 2
    text_svg, tw, th = wordmark(color, tx, ty)
    W = tx + tw + pad
    H = mark_h + 2 * pad
    body = f'<g transform="translate({pad},{pad})">\n    {mark(color)}\n  </g>\n  {text_svg}'
    return svg_doc(W, H, body, bg)


def stacked(color, bg=None):
    pad = 70
    _, tw, th = wordmark(color, 0, 0)
    W = tw + 2 * pad
    mark_scale = 1.15
    mw = 200 * mark_scale
    mh = 240 * mark_scale
    mx = (W - mw) / 2
    ty = pad + mh + 44
    text_svg, tw, th = wordmark(color, pad, ty)
    H = ty + th + pad
    body = (
        f'<g transform="translate({mx:.2f},{pad}) scale({mark_scale})">\n    {mark(color)}\n  </g>\n  {text_svg}'
    )
    return svg_doc(W, H, body, bg)


def icon(color, bg=None):
    pad = 28
    body = f'<g transform="translate({pad + 20},{pad})">\n    {mark(color)}\n  </g>'
    return svg_doc(240 + 2 * pad, 240 + 2 * pad, body, bg)


files = {
    "mvjc-legal-logo-horizontal-burgundy.svg": horizontal(GOLD, BURGUNDY),
    "mvjc-legal-logo-horizontal-gold.svg": horizontal(GOLD),
    "mvjc-legal-logo-horizontal-dark.svg": horizontal(INK),
    "mvjc-legal-logo-stacked-burgundy.svg": stacked(GOLD, BURGUNDY),
    "mvjc-legal-logo-stacked-gold.svg": stacked(GOLD),
    "mvjc-legal-icon-burgundy.svg": icon(GOLD, BURGUNDY),
    "mvjc-legal-icon-gold.svg": icon(GOLD),
}
for name, doc in files.items():
    (OUT / name).write_text(doc)
    print(name)
