"""Builds the optimised WebP images used on the site from the originals in assets-src/.

Run from the project root:  python3 scripts/build-images.py
Needs Pillow (pip install pillow). The statue cutout itself comes from
scripts/remove-bg.swift (macOS Vision), run once on assets-src/statue-src.jpg.

Outputs (public/images/):
  lady-justice.webp          bronze statue, transparent background (hero)
  pill-signing.webp          small photo inside the requirement-map headline
  ascii-banner-desktop.webp  Pannini painting rendered as coloured text (footer)
  ascii-banner-mobile.webp   same effect, mobile crop
  sectors/*.webp             sector desk photos (Unsplash), 800x600
  logo-splash.webp           smaller copy of the logo for the loading screen
  logo-mvjc.webp             the client's original logo, white made transparent (lossless)
  ../favicon.png             M mark cropped from the original logo
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src"
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

MONO_FONTS = [
    "/System/Library/Fonts/Menlo.ttc",
    "/System/Library/Fonts/Supplemental/Courier New Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
]


def save_webp(img, name, quality=80):
    path = OUT / name
    img.save(path, "WEBP", quality=quality, method=6)
    print(f"  {name:28s} {img.width}x{img.height}  {path.stat().st_size // 1024} KB")


# 1. Statue: warm the blue-grey patina towards bronze, keep the transparency.
def build_statue():
    im = Image.open(SRC / "statue-cutout.png").convert("RGBA")
    im = im.crop(im.getbbox())
    r, g, b, a = im.split()
    r = r.point(lambda v: min(255, int(v * 1.16 + 10)))
    g = g.point(lambda v: min(255, int(v * 0.98 + 2)))
    b = b.point(lambda v: int(v * 0.70))
    rgb = Image.merge("RGB", (r, g, b))
    rgb = ImageEnhance.Contrast(rgb).enhance(1.08)
    rgb = ImageEnhance.Color(rgb).enhance(1.15)
    out = Image.merge("RGBA", (*rgb.split(), a))
    out.thumbnail((1000, 1100), Image.LANCZOS)
    save_webp(out, "lady-justice.webp", quality=86)


def crop_to_ratio(img, ratio, y_bias=0.5, x_bias=0.5):
    """Crop to width/height = ratio. Bias 0..1 picks where the crop sits."""
    w, h = img.size
    if w / h > ratio:
        nw = int(h * ratio)
        x = int((w - nw) * x_bias)
        return img.crop((x, 0, x + nw, h))
    nh = int(w / ratio)
    y = int((h - nh) * y_bias)
    return img.crop((0, y, w, y + nh))


# 2. Full-bleed painting section.
def build_painting():
    im = Image.open(SRC / "cole.jpg").convert("RGB")
    im = crop_to_ratio(im, 16 / 9, y_bias=0.55)
    for width in (2400, 1200):
        save_webp(im.resize((width, int(width * 9 / 16)), Image.LANCZOS), f"painting-{width}.webp", quality=76)


# 3. ASCII / text-dither banner: each cell becomes one character, coloured by the
#    painting underneath, drawn over a dimmed copy of the painting.
RAMP = ".:o0O"  # darker -> brighter


def ascii_render(img, size, cell, font_size):
    W, H = size
    cw, ch = cell
    base = img.resize((W, H), Image.LANCZOS)
    cols, rows = W // cw, H // ch
    cells = base.resize((cols, rows), Image.BOX)

    bg = ImageEnhance.Brightness(base.filter(ImageFilter.GaussianBlur(2))).enhance(0.36)
    canvas = bg.copy()
    draw = ImageDraw.Draw(canvas)
    font = None
    for f in MONO_FONTS:
        if Path(f).exists():
            font = ImageFont.truetype(f, font_size)
            break
    if font is None:
        raise SystemExit("No monospace font found; add one to MONO_FONTS")

    px = cells.load()
    for y in range(rows):
        for x in range(cols):
            r, g, b = px[x, y]
            lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
            char = RAMP[min(len(RAMP) - 1, int(lum * len(RAMP) * 1.05))]
            boost = 1.28
            color = (min(255, int(r * boost)), min(255, int(g * boost)), min(255, int(b * boost)))
            draw.text((x * cw + cw / 2, y * ch + ch / 2), char, fill=color, font=font, anchor="mm")
    return canvas


def build_ascii_banner():
    im = Image.open(SRC / "pannini.jpg").convert("RGB")
    im = ImageEnhance.Color(im).enhance(1.12)
    desktop = ascii_render(crop_to_ratio(im, 3.0, y_bias=0.35), (2400, 800), (13, 16), 18)
    save_webp(desktop, "ascii-banner-desktop.webp", quality=78)
    mobile = ascii_render(crop_to_ratio(im, 1.62, y_bias=0.4, x_bias=0.45), (780, 480), (12, 15), 16)
    save_webp(mobile, "ascii-banner-mobile.webp", quality=78)


# 4. Logo: the client's original file (assets-src/logo-original.jpg), not redrawn.
#    Its white background is made transparent with an exact colour-to-alpha against white,
#    so on white it looks identical to the original and shapes/colours are unchanged.
def white_to_alpha(img):
    img = img.convert("RGB")
    out = Image.new("RGBA", img.size)
    data = []
    for r, g, b in img.getdata():
        a = max(255 - r, 255 - g, 255 - b)
        if a <= 4:  # JPEG noise in the white background
            data.append((255, 255, 255, 0))
            continue
        k = 255 / a
        data.append((
            max(0, min(255, round(255 - (255 - r) * k))),
            max(0, min(255, round(255 - (255 - g) * k))),
            max(0, min(255, round(255 - (255 - b) * k))),
            a,
        ))
    out.putdata(data)
    return out


def build_logo():
    logo = white_to_alpha(Image.open(SRC / "logo-original.jpg"))
    # Client request: drop the tagline line ("From business formation to business growth").
    # Cut at the first empty row below the mark and wordmark; nothing else is changed.
    a = logo.getchannel("A")
    filled = [a.crop((0, y, logo.width, y + 1)).getbbox() is not None for y in range(logo.height)]
    first = filled.index(True)
    gap = next(y for y in range(first, logo.height) if not filled[y])
    logo = logo.crop((0, 0, logo.width, gap))
    left, top, right, bottom = logo.getchannel("A").getbbox()
    pad = 6
    logo = logo.crop((max(0, left - pad), max(0, top - pad), min(logo.width, right + pad), min(logo.height, bottom + pad)))
    path = OUT / "logo-mvjc.webp"
    logo.save(path, "WEBP", lossless=True, method=6)
    print(f"  {'logo-mvjc.webp':28s} {logo.width}x{logo.height}  {path.stat().st_size // 1024} KB (lossless)")

    # Smaller copy of the same logo for the loading screen (shown ~300px wide, so 640px covers 2x screens).
    splash = logo.resize((640, round(640 * logo.height / logo.width)), Image.LANCZOS)
    spath = OUT / "logo-splash.webp"
    splash.save(spath, "WEBP", quality=90, method=6)
    print(f"  {'logo-splash.webp':28s} {splash.width}x{splash.height}  {spath.stat().st_size // 1024} KB")

    # Favicon: the M mark from the same file, cropped (left of the vertical divider), on a square canvas.
    #   The divider is the first narrow run of filled columns in the upper half.
    alpha = logo.getchannel("A")
    band = range(logo.height // 5, logo.height // 2)
    filled = [any(alpha.getpixel((x, y)) > 128 for y in band) for x in range(logo.width)]
    runs, x = [], 0
    while x < logo.width:
        if filled[x]:
            start = x
            while x < logo.width and filled[x]:
                x += 1
            runs.append((start, x))
        x += 1
    divider = next(s for s, e in runs if e - s <= 14 and s > logo.width * 0.1)
    mark = logo.crop((0, 0, divider - 10, logo.height))
    ma = mark.getchannel("A")
    rows = [ma.crop((0, y, mark.width, y + 1)).getbbox() is not None for y in range(mark.height)]
    first = rows.index(True)
    end = next((y for y in range(first, mark.height) if not rows[y]), mark.height)  # stop above any tagline
    mark = mark.crop((0, first, mark.width, end))
    mark = mark.crop(mark.getchannel("A").getbbox())
    side = int(max(mark.size) * 1.12)
    icon = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    icon.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2), mark)
    icon.resize((192, 192), Image.LANCZOS).save(ROOT / "public" / "favicon.png")
    print("  favicon.png                  192x192 (M mark cropped from the original logo)")


# 5. Sector desk photos (Unsplash originals in assets-src/sectors): 4:3 WebP for the Services page.
SECTOR_CROPS = {  # key: (x_bias, y_bias) so the subject stays in frame
    "food": (0.5, 0.5), "hospitality": (0.5, 0.55), "pharma": (0.5, 0.5), "cosmetics": (0.5, 0.5),
    "real-estate": (0.5, 0.45), "manufacturing": (0.35, 0.5), "import-export": (0.55, 0.55),
}


def build_sectors():
    out = OUT / "sectors"
    out.mkdir(exist_ok=True)
    for key, (xb, yb) in SECTOR_CROPS.items():
        im = Image.open(SRC / "sectors" / f"{key}.jpg").convert("RGB")
        im = crop_to_ratio(im, 4 / 3, y_bias=yb, x_bias=xb).resize((800, 600), Image.LANCZOS)
        save_webp(im, f"sectors/{key}.webp", quality=76)


# 6. Small pill image inside the "Every Licence..." headline: a hand signing documents (Unsplash).
def build_inline():
    im = Image.open(SRC / "documents.jpg").convert("RGB")
    im = crop_to_ratio(im, 2.0, y_bias=0.45, x_bias=0.3).resize((400, 200), Image.LANCZOS)
    save_webp(im, "pill-signing.webp", quality=80)


if __name__ == "__main__":
    print("Building images into", OUT)
    build_logo()
    build_statue()
    # build_painting()  # Thomas Cole painting section was replaced; kept for reference
    build_inline()
    build_ascii_banner()
    build_sectors()
