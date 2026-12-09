// Card photographs, built by scripts/build-images.py as AVIF and WebP in these widths. Sources
// and licences are listed in public/images/CREDITS.txt. No gavels, scales or statues (brief, section 8).
export const PHOTOS = {
  documents: { base: "/images/photos/documents", widths: [480, 800], width: 800, height: 800, alt: "Hands signing a document at a desk" },
  building: { base: "/images/photos/building", widths: [480, 800], width: 800, height: 1000, alt: "Office tower seen from below" },
  seal: { base: "/images/photos/seal", widths: [320, 480], width: 480, height: 480, alt: "Wax seal on a folded paper" },
  calculator: { base: "/images/photos/calculator", widths: [320, 480], width: 480, height: 480, alt: "Calculator beside a keyboard" },
  library: { base: "/images/photos/library", widths: [320, 480], width: 480, height: 480, alt: "Shelves of bound books" },
};

const srcSet = (photo, ext) => photo.widths.map((w) => `${photo.base}-${w}.${ext} ${w}w`).join(", ");

// AVIF first, WebP as the fallback, loaded lazily unless `eager`.
// `sizes` tells the browser how wide the photo is shown, so it picks the smallest file that fits.
// decorative: the text beside it already says what the card is, so the photo has empty alt text.
export default function Photo({ name, sizes = "(min-width: 1024px) 33vw, 100vw", decorative = false, eager = false, className = "" }) {
  const photo = PHOTOS[name];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo, "webp")} sizes={sizes} />
      <img
        src={`${photo.base}-${photo.widths[0]}.webp`}
        width={photo.width}
        height={photo.height}
        alt={decorative ? "" : photo.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
