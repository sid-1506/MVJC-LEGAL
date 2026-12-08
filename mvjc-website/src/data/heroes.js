// The dark photograph behind each page's title. Built by scripts/build-images.py as AVIF and WebP
// in these widths; sources and licences are listed in public/images/CREDITS.txt.
// Plain JavaScript with no imports, so the server can read it too (shared/seo.js preloads the photo).
export const HERO_PHOTOS = {
  home: {
    base: "/images/hero/home", widths: [768, 1280, 1920], width: 1920, height: 1280,
    mobile: { base: "/images/hero/home-m", widths: [480, 828] }, // upright crop for phones
    alt: "Bronze statue of Lady Justice holding the scales, on a dark background",
  },
  about: {
    base: "/images/hero/about", widths: [768, 1280, 1920], width: 1920, height: 1080,
    alt: "Shelves of bound books in a dark library",
  },
  services: {
    base: "/images/hero/services", widths: [768, 1280, 1920], width: 1920, height: 1080,
    alt: "Wooden gavel resting on a closed book",
  },
  contact: {
    base: "/images/hero/contact", widths: [768, 1280], width: 1280, height: 720,
    alt: "Gavel on a dark surface",
  },
};

export const MOBILE_PHOTO_QUERY = "(max-width: 767px)";
export const photoSrcSet = (photo, ext) => photo.widths.map((w) => `${photo.base}-${w}.${ext} ${w}w`).join(", ");
