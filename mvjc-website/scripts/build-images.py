"""Builds the optimised images used on the site.

Run from the project root:  python3 scripts/build-images.py
Needs Pillow with WebP and AVIF support (pip install pillow).

Sources:
  assets-src/                              photos
  ../brand/mvjc-legal-consultancy-logo/    the MVJC Legal Consultancy logo (never redrawn here)

Outputs (public/):
  images/photos/*.{avif,webp}                     card photos (Unsplash), a light warm grade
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


# 3. Card photos (Unsplash originals in assets-src). No gavels, scales or statues (brief,
#    section 8): documents and signing, a corporate building, a wax seal, a calculator.
#    Each one is graded the same way so they read as one set: a little less colour, a touch warm.
def grade(im, sat=0.85, bright=0.97, contrast=1.04):
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Brightness(im).enhance(bright)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    # Warm it slightly towards the site's paper (#f1ece5) and charcoal.
    return Image.blend(im, Image.new("RGB", im.size, (120, 96, 72)), 0.06)


def save_set(im, base, widths, webp_q=76, avif_q=54):
    for width in widths:
        if width > im.width:
            continue
        sized = im.resize((width, round(width * im.height / im.width)), Image.LANCZOS)
        for ext, kind, q in (("webp", "WEBP", webp_q), ("avif", "AVIF", avif_q)):
            path = OUT / f"{base}-{width}.{ext}"
            path.parent.mkdir(parents=True, exist_ok=True)
            sized.save(path, kind, quality=q, **({"method": 6} if ext == "webp" else {}))
            print(f"  {base}-{width}.{ext:5s} {sized.width}x{sized.height}  {path.stat().st_size // 1024} KB")


# name: (source, ratio, x_bias, y_bias, widths, saturation, brightness, contrast)
PHOTOS = {
    "photos/documents": ("documents.jpg", 1, 0.55, 0.5, (480, 800), 0.8, 1.0, 1.04),
    "photos/building": ("dark/building.jpg", 4 / 5, 0.5, 0.4, (480, 800), 0.6, 1.25, 1.02),
    "photos/seal": ("dark/seal.jpg", 1, 0.5, 0.5, (320, 480), 0.9, 1.08, 1.02),
    "photos/calculator": ("dark/calculator.jpg", 1, 0.55, 0.5, (320, 480), 0.55, 1.0, 1.04),
    "photos/library": ("dark/library.jpg", 1, 0.5, 0.5, (320, 480), 0.75, 1.3, 1.02),
}


def build_photos():
    for base, (src, ratio, xb, yb, widths, sat, bright, contrast) in PHOTOS.items():
        im = Image.open(SRC / src).convert("RGB")
        im = crop_to_ratio(im, ratio, y_bias=yb, x_bias=xb)
        save_set(grade(im, sat, bright, contrast), base, widths)


if __name__ == "__main__":
    print("Building images into", OUT)
    build_brand()
    build_photos()
