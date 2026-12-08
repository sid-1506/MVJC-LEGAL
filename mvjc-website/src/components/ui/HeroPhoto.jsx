import { HERO_PHOTOS, MOBILE_PHOTO_QUERY, photoSrcSet } from "@/data/heroes.js";

// The full-width photograph behind a page's title: AVIF first, WebP as the fallback, and an
// upright crop for phones where one exists. It is the largest thing on the first screen, so it
// loads first (shared/seo.js preloads the same files).
export default function HeroPhoto({ name, className = "" }) {
  const photo = HERO_PHOTOS[name];
  const { mobile } = photo;
  return (
    <picture className={className}>
      {mobile && <source media={MOBILE_PHOTO_QUERY} type="image/avif" srcSet={photoSrcSet(mobile, "avif")} sizes="100vw" />}
      {mobile && <source media={MOBILE_PHOTO_QUERY} type="image/webp" srcSet={photoSrcSet(mobile, "webp")} sizes="100vw" />}
      <source type="image/avif" srcSet={photoSrcSet(photo, "avif")} sizes="100vw" />
      <source type="image/webp" srcSet={photoSrcSet(photo, "webp")} sizes="100vw" />
      <img src={`${photo.base}-${photo.widths[1]}.webp`} width={photo.width} height={photo.height} alt={photo.alt} decoding="async" fetchpriority="high" />
    </picture>
  );
}
