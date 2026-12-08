"""Builds the optimised images used on the site.

Run from the project root:  python3 scripts/build-images.py
Needs Pillow with WebP and AVIF support (pip install pillow).

Sources:
  assets-src/                              photos
  ../brand/mvjc-legal-consultancy-logo/    the MVJC Legal Consultancy logo (never redrawn here)

Outputs (public/):
  images/sectors/*.webp                           sector desk photos (Unsplash), 800x600, graded dark
  images/hero/*.{avif,webp}                       dark full-width photos behind each page's title
  images/dark/*.{avif,webp}                       dark photos for the home page cards
  brand/*.svg                                     logo files, copied byte for byte
  favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
                                                  icon-only mark, gold on burgundy
  og-image.jpg                                    1200x630 crop of the logo mockup
"""

import shutil
from pathlib import Path

from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src"
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

def save_webp(img, name, quality=80):
    path = OUT / name
    img.save(path, "WEBP", quality=quality, method=6)
    print(f"  {name:28s} {img.width}x{img.height}  {path.stat().st_size // 1024} KB")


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


# 2. Brand files from the MVJC Legal Consultancy logo folder. The SVGs are copied byte for byte;
#    the PNG icons are plain resizes of the supplied icon PNG; the Open Graph image is a crop of
#    the supplied mockup. Nothing is redrawn, recoloured or re-typeset.
BRAND = ROOT.parent / "brand" / "mvjc-legal-consultancy-logo"
PUBLIC = ROOT / "public"
BRAND_SVGS = {
    "mvjc-legal-logo-horizontal-gold.svg": "logo-horizontal-gold.svg",
    "mvjc-legal-logo-horizontal-dark.svg": "logo-horizontal-dark.svg",
    "mvjc-legal-logo-stacked-gold.svg": "logo-stacked-gold.svg",
    "mvjc-legal-icon-gold.svg": "icon-gold.svg",
    "mvjc-legal-icon-burgundy.svg": "icon-burgundy.svg",
}


def build_brand():
    out = PUBLIC / "brand"
    out.mkdir(exist_ok=True)
    for src, dst in BRAND_SVGS.items():
        shutil.copyfile(BRAND / src, out / dst)
        print(f"  brand/{dst}")
    shutil.copyfile(BRAND / "mvjc-legal-icon-burgundy.svg", PUBLIC / "favicon.svg")

    icon = Image.open(BRAND / "png" / "mvjc-legal-icon-burgundy.png").convert("RGB")
    for name, size in (("favicon-32.png", 32), ("apple-touch-icon.png", 180), ("icon-192.png", 192), ("icon-512.png", 512)):
        icon.resize((size, size), Image.LANCZOS).save(PUBLIC / name, optimize=True)
        print(f"  {name:28s} {size}x{size}")

    # Open Graph image: a 1200x630 window of the mockup, centred on the logo.
    mock = Image.open(BRAND / "png" / "mvjc-legal-logo-mockup@2x.png").convert("RGB")
    cx, cy, w, h = 1050, 1362, 1800, 945
    og = mock.crop((cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2)).resize((1200, 630), Image.LANCZOS)
    og.save(PUBLIC / "og-image.jpg", "JPEG", quality=84, optimize=True, progressive=True)
    print(f"  {'og-image.jpg':28s} 1200x630  {(PUBLIC / 'og-image.jpg').stat().st_size // 1024} KB")


# 3. Sector desk photos (Unsplash originals in assets-src/sectors): 4:3 WebP for the Services page.
SECTOR_CROPS = {  # key: (x_bias, y_bias) so the subject stays in frame
    "food": (0.5, 0.5), "hospitality": (0.5, 0.55), "pharma": (0.5, 0.5), "cosmetics": (0.5, 0.5),
    "real-estate": (0.5, 0.45), "manufacturing": (0.5, 0.42), "import-export": (0.55, 0.55),
}
SECTOR_BRIGHT = {"manufacturing": 1.12, "food": 1.0}  # already dark photos: do not darken them further
SECTOR_SRC = {"food": "dark/food.jpg"}  # the same dish photo as the Home page card (no people in it)


def build_sectors():
    out = OUT / "sectors"
    out.mkdir(exist_ok=True)
    for key, (xb, yb) in SECTOR_CROPS.items():
        im = Image.open(SRC / SECTOR_SRC.get(key, f"sectors/{key}.jpg")).convert("RGB")
        im = crop_to_ratio(im, 4 / 3, y_bias=yb, x_bias=xb).resize((800, 600), Image.LANCZOS)
        save_webp(grade_dark(im, sat=0.62, bright=SECTOR_BRIGHT.get(key, 0.74), contrast=1.06), f"sectors/{key}.webp", quality=76)


# 4. Dark photos (Unsplash originals in assets-src/dark): the page heroes and the home page cards.
#    Each one is graded the same way so they read as one set: less colour, darker, a touch warm.
def grade_dark(im, sat=0.6, bright=0.9, contrast=1.05):
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Brightness(im).enhance(bright)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    # Warm the blacks slightly towards the site's charcoal (#16110f).
    return Image.blend(im, Image.new("RGB", im.size, (30, 22, 18)), 0.08)


def save_set(im, base, widths, webp_q=74, avif_q=52):
    for width in widths:
        if width > im.width:
            continue
        sized = im.resize((width, round(width * im.height / im.width)), Image.LANCZOS)
        for ext, kind, q in (("webp", "WEBP", webp_q), ("avif", "AVIF", avif_q)):
            path = OUT / f"{base}-{width}.{ext}"
            path.parent.mkdir(parents=True, exist_ok=True)
            sized.save(path, kind, quality=q, **({"method": 6} if ext == "webp" else {}))
            print(f"  {base}-{width}.{ext:5s} {sized.width}x{sized.height}  {path.stat().st_size // 1024} KB")


# name: (source, ratio or None, x_bias, y_bias, widths, saturation, brightness, contrast)
DARK = {
    "hero/home": ("hero-statue", 3 / 2, 0.5, 0.5, (768, 1280, 1920), 0.7, 0.92, 1.06),
    "hero/home-m": ("hero-statue", 3 / 5, 0.62, 0.5, (480, 828), 0.7, 0.92, 1.06),
    "hero/about": ("library", 16 / 9, 0.5, 0.5, (768, 1280, 1920), 0.5, 0.7, 1.05),
    "hero/services": ("gavel-book", 16 / 9, 0.6, 0.5, (768, 1280, 1920), 0.6, 0.8, 1.08),
    "hero/contact": ("gavel-dark", 16 / 9, 0.3, 0.5, (768, 1280, 1920), 0.7, 1.1, 1.05),
    "dark/gavel": ("gavel-gold", 4 / 3, 0.3, 0.6, (480, 960), 0.75, 1.0, 1.05),
    "dark/food": ("food", 4 / 5, 0.5, 0.5, (480, 800), 0.6, 0.95, 1.05),
    "dark/calculator": ("calculator", 3 / 2, 0.55, 0.5, (640, 1200), 0.1, 0.46, 1.1),
    "dark/seal": ("seal", 1, 0.5, 0.5, (480, 800), 0.5, 0.46, 1.12),
    "dark/building": ("building", 4 / 5, 0.5, 0.4, (480, 800), 0.35, 0.9, 1.08),
    "dark/book": ("gavel-book", 1, 0.9, 0.5, (480, 960), 0.6, 0.85, 1.08),
}


def build_dark():
    for base, (src, ratio, xb, yb, widths, sat, bright, contrast) in DARK.items():
        im = Image.open(SRC / "dark" / f"{src}.jpg").convert("RGB")
        if ratio:
            im = crop_to_ratio(im, ratio, y_bias=yb, x_bias=xb)
        save_set(grade_dark(im, sat, bright, contrast), base, widths)


if __name__ == "__main__":
    print("Building images into", OUT)
    build_brand()
    build_sectors()
    build_dark()
