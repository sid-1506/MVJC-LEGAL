import { PHOTOS } from "@/data/photos.js";
import { photoSrcSet } from "@/data/heroes.js";

// A card photograph (src/data/photos.js): AVIF first, WebP as the fallback, loaded lazily.
// `sizes` tells the browser how wide the photo is shown, so it picks the smallest file that fits.
export default function Photo({ name, sizes = "(min-width: 1024px) 33vw, 100vw", alt = "", className = "" }) {
  const photo = PHOTOS[name];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={photoSrcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(photo, "webp")} sizes={sizes} />
      <img src={`${photo.base}-${photo.widths[0]}.webp`} width={photo.width} height={photo.height} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}
