"""Procedural bookshelf illustration in the MVJC palette (navy / teal / warm tan).
Writes an SVG. Seeded, so the output is reproducible."""
import random, sys

random.seed(11)
W, H = 1600, 1200
OUT = sys.argv[1]

BOOK_COLORS = [
    ("#1B2B45", 6), ("#22385A", 5), ("#13223A", 5), ("#2B4468", 3),   # navy
    ("#1A6A5E", 4), ("#1F7F70", 3), ("#134E47", 3), ("#2E8E7C", 1),   # teal
    ("#5A2328", 2), ("#6E2F2C", 1),                                   # oxblood
    ("#9C7A54", 2), ("#B39168", 1), ("#D6CBB6", 2), ("#E6DFD1", 1),   # tan / cream
    ("#3B4859", 2), ("#2A3340", 2),                                   # slate
]
pool = [c for c, w in BOOK_COLORS for _ in range(w)]
GOLD = "#C9AE78"

out = []
add = out.append

add(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
add("""<defs>
<linearGradient id="spine" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#000" stop-opacity=".45"/>
  <stop offset=".18" stop-color="#fff" stop-opacity=".10"/>
  <stop offset=".45" stop-color="#fff" stop-opacity=".04"/>
  <stop offset=".85" stop-color="#000" stop-opacity=".18"/>
  <stop offset="1" stop-color="#000" stop-opacity=".55"/>
</linearGradient>
<linearGradient id="flat" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity=".10"/>
  <stop offset="1" stop-color="#000" stop-opacity=".35"/>
</linearGradient>
<linearGradient id="back" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0B1422"/>
  <stop offset="1" stop-color="#101C2E"/>
</linearGradient>
<linearGradient id="cellShade" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#000" stop-opacity=".55"/>
  <stop offset=".25" stop-color="#000" stop-opacity="0"/>
</linearGradient>
<linearGradient id="board" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3A3029"/>
  <stop offset=".18" stop-color="#2A221D"/>
  <stop offset="1" stop-color="#16110E"/>
</linearGradient>
<linearGradient id="side" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#120E0B"/>
  <stop offset=".7" stop-color="#2A221D"/>
  <stop offset="1" stop-color="#1A1411"/>
</linearGradient>
<linearGradient id="underBoard" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#000" stop-opacity=".55"/>
  <stop offset="1" stop-color="#000" stop-opacity="0"/>
</linearGradient>
<radialGradient id="light" cx=".78" cy=".12" r=".85">
  <stop offset="0" stop-color="#FFD9A6" stop-opacity=".22"/>
  <stop offset=".45" stop-color="#FFD9A6" stop-opacity=".06"/>
  <stop offset="1" stop-color="#FFD9A6" stop-opacity="0"/>
</radialGradient>
<radialGradient id="vignette" cx=".55" cy=".45" r=".75">
  <stop offset=".55" stop-color="#050B16" stop-opacity="0"/>
  <stop offset="1" stop-color="#050B16" stop-opacity=".75"/>
</radialGradient>
</defs>""")

add(f'<rect width="{W}" height="{H}" fill="url(#back)"/>')

SIDE = 46
BOARD = 30
ROWS = 4
TOP = 40
cell_h = (H - TOP - BOARD * ROWS) / ROWS

def book_vertical(x, base, w, h, color, lean=0):
    g = []
    tf = f' transform="rotate({lean:.1f} {x + (w if lean > 0 else 0):.1f} {base:.1f})"' if lean else ""
    g.append(f'<g{tf}>')
    g.append(f'<rect x="{x:.1f}" y="{base - h:.1f}" width="{w:.1f}" height="{h:.1f}" rx="1.5" fill="{color}"/>')
    # decoration
    r = random.random()
    if r < 0.55:
        for yy in (base - h + 12 + random.random() * 6, base - 18 - random.random() * 8):
            g.append(f'<rect x="{x + 1:.1f}" y="{yy:.1f}" width="{w - 2:.1f}" height="2.2" fill="{GOLD}" opacity=".65"/>')
    if r < 0.35 and w > 24:
        ly = base - h * (0.55 + random.random() * 0.15)
        g.append(f'<rect x="{x + w * 0.2:.1f}" y="{ly:.1f}" width="{w * 0.6:.1f}" height="{h * 0.16:.1f}" rx="1" fill="#000" opacity=".22"/>')
        for k in range(2):
            g.append(f'<rect x="{x + w * 0.3:.1f}" y="{ly + 7 + k * 7:.1f}" width="{w * 0.4:.1f}" height="1.6" fill="{GOLD}" opacity=".6"/>')
    elif r < 0.6:
        g.append(f'<rect x="{x + w * 0.42:.1f}" y="{base - h * 0.62:.1f}" width="{w * 0.16:.1f}" height="{h * 0.3:.1f}" fill="{GOLD}" opacity=".35"/>')
    g.append(f'<rect x="{x:.1f}" y="{base - h:.1f}" width="{w:.1f}" height="{h:.1f}" rx="1.5" fill="url(#spine)"/>')
    g.append("</g>")
    return "".join(g)

def stack_flat(x, base, max_w):
    g = []
    y = base
    n = random.randint(3, 5)
    widths = sorted([random.uniform(max_w * 0.7, max_w) for _ in range(n)], reverse=True)
    for wdt in widths:
        th = random.uniform(14, 24)
        off = random.uniform(-6, 6)
        c = random.choice(pool)
        g.append(f'<rect x="{x + (max_w - wdt) / 2 + off:.1f}" y="{y - th:.1f}" width="{wdt:.1f}" height="{th:.1f}" rx="1.5" fill="{c}"/>')
        g.append(f'<rect x="{x + (max_w - wdt) / 2 + off:.1f}" y="{y - th:.1f}" width="{wdt:.1f}" height="{th:.1f}" rx="1.5" fill="url(#flat)"/>')
        if random.random() < 0.5:
            g.append(f'<rect x="{x + (max_w - wdt) / 2 + off + 8:.1f}" y="{y - th / 2 - 1:.1f}" width="{wdt - 16:.1f}" height="1.6" fill="{GOLD}" opacity=".5"/>')
        y -= th
    return "".join(g), y

for row in range(ROWS):
    top = TOP + row * (cell_h + BOARD)
    base = top + cell_h
    # back shading inside the cell
    add(f'<rect x="0" y="{top:.1f}" width="{W}" height="{cell_h:.1f}" fill="url(#cellShade)"/>')
    x = SIDE + random.uniform(10, 40)
    right = W - SIDE - 10
    while x < right - 20:
        r = random.random()
        if r < 0.07 and x < right - 200:
            # a flat stack, maybe with an upright group after it
            mw = random.uniform(130, 190)
            s, ytop = stack_flat(x, base, mw)
            add(s)
            x += mw + random.uniform(10, 26)
            continue
        if r < 0.1:
            x += random.uniform(30, 90)  # gap
            continue
        # a run of upright books
        run = random.randint(5, 14)
        for i in range(run):
            if x > right - 20:
                break
            w = random.uniform(18, 44)
            h = cell_h * random.uniform(0.62, 0.93)
            c = random.choice(pool)
            add(book_vertical(x, base, w, h, c))
            x += w + random.uniform(0.5, 2.5)
        # sometimes finish the run with a leaning book
        if random.random() < 0.45 and x < right - 60:
            w = random.uniform(22, 36)
            h = cell_h * random.uniform(0.7, 0.88)
            add(book_vertical(x + 6, base, w, h, random.choice(pool), lean=random.choice([9, 12, 15])))
            x += w + 38
        else:
            x += random.uniform(2, 10)
    # shelf board and the shadow under it
    add(f'<rect x="0" y="{base:.1f}" width="{W}" height="{BOARD}" fill="url(#board)"/>')
    add(f'<rect x="0" y="{base:.1f}" width="{W}" height="2" fill="#5A4A3C" opacity=".6"/>')
    add(f'<rect x="0" y="{base + BOARD:.1f}" width="{W}" height="40" fill="url(#underBoard)"/>')

# top board and side panels
add(f'<rect x="0" y="0" width="{W}" height="{TOP}" fill="url(#board)"/>')
add(f'<rect x="0" y="0" width="{SIDE}" height="{H}" fill="url(#side)"/>')
add(f'<rect x="{W - SIDE}" y="0" width="{SIDE}" height="{H}" fill="url(#side)" transform="scale(-1 1) translate({-2 * W + SIDE} 0)"/>')
add(f'<rect x="{W - SIDE}" y="0" width="{SIDE}" height="{H}" fill="url(#side)"/>')

# light, navy grade, vignette
add(f'<rect width="{W}" height="{H}" fill="url(#light)"/>')
add(f'<rect width="{W}" height="{H}" fill="#0F1D33" opacity=".18"/>')
add(f'<rect width="{W}" height="{H}" fill="url(#vignette)"/>')
add("</svg>")

svg = "\n".join(out)
with open(OUT, "w") as fh:
    fh.write(svg)
print("wrote", OUT, len(svg) // 1024, "KB")
