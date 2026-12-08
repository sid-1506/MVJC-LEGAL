// Head tags for one page: title, description, canonical, Open Graph, Twitter card and the
// ProfessionalService structured data. Used at build time (vite.config.js) and again by the
// server for each request (server/app.js), so every address gets its own tags without JavaScript.
import { SITE } from "../src/config/site.js";
import { PAGES } from "../src/config/navigation.js";
import { HERO_PHOTOS, MOBILE_PHOTO_QUERY, photoSrcSet } from "../src/data/heroes.js";

export const SEO_OPEN = "<!--seo-->";
export const SEO_CLOSE = "<!--/seo-->";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const pageForPath = (pathname = "/") => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return Object.values(PAGES).find((p) => p.path === clean) || PAGES.home;
};

// The page's title photograph is the largest element on the first screen, so the browser is told
// to fetch it early: the upright crop on phones where there is one, the wide one otherwise.
const preload = (photo, media) =>
  `<link rel="preload" as="image" type="image/avif" href="${photo.base}-${photo.widths[photo.widths.length - 1]}.avif" imagesrcset="${photoSrcSet(photo, "avif")}" imagesizes="100vw"${media ? ` media="${media}"` : ""} fetchpriority="high" />`;
const photoPreloads = (photo) => {
  if (!photo) return [];
  if (!photo.mobile) return [preload(photo)];
  return [preload(photo.mobile, MOBILE_PHOTO_QUERY), preload(photo, `not all and ${MOBILE_PHOTO_QUERY}`)];
};

// origin: the site's public address without a trailing slash ("" when it is not known yet).
// modules: built script files this page needs, so the browser fetches them with the main script
// instead of after it (the server reads them from the build manifest).
export function headTags({ origin = "", page = PAGES.home, modules = [] } = {}) {
  const abs = (p) => `${origin}${p}`;
  // Structured data: name, phone, web address and logo only. No postal address until the client provides one.
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.brandName,
    telephone: SITE.phoneHref,
    ...(origin ? { url: abs("/"), logo: abs("/icon-512.png") } : {}),
  };
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    origin && `<link rel="canonical" href="${esc(abs(page.path))}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.brandName)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    origin && `<meta property="og:url" content="${esc(abs(page.path))}" />`,
    `<meta property="og:image" content="${esc(abs("/og-image.jpg"))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SITE.brandName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(abs("/og-image.jpg"))}" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    ...photoPreloads(HERO_PHOTOS[page.photo]),
    ...modules.map((file) => `<link rel="modulepreload" href="${esc(file)}" />`),
  ]
    .filter(Boolean)
    .join("\n    ");
}

// Replaces whatever sits between the two markers in index.html.
export function applyHead(html, options) {
  const start = html.indexOf(SEO_OPEN);
  const end = html.indexOf(SEO_CLOSE);
  if (start === -1 || end === -1) return html;
  return `${html.slice(0, start)}${SEO_OPEN}\n    ${headTags(options)}\n    ${html.slice(end)}`;
}
