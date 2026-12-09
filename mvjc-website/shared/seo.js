// Head tags for one page (a route from shared/routes.js): title, description, canonical, Open
// Graph, Twitter card and structured data, plus robots.txt and sitemap.xml. Used at build time
// (vite.config.js writes one HTML file per page) and again by the Express server for each request
// (server/app.js), so every address gets its own tags without JavaScript on either kind of host.
//
// Structured data (brief, section 10): ProfessionalService (a kind of LocalBusiness) on Home and
// Contact, BreadcrumbList on every inner page, FAQPage on service pages that have FAQs, Article
// on articles.
import { SITE } from "../src/config/site.js";
import { articleBySlug } from "../src/data/resources.js";
import { ROUTES, routeForPath } from "./routes.js";

export const SEO_OPEN = "<!--seo-->";
export const SEO_CLOSE = "<!--/seo-->";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

export { routeForPath };

function structuredData(route, origin) {
  const abs = (p) => `${origin}${p}`;
  const blocks = [];
  if (route.organisation) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: SITE.brandName,
      alternateName: SITE.shortName,
      slogan: SITE.tagline,
      description: SITE.description,
      telephone: SITE.phoneHref,
      ...(SITE.email ? { email: SITE.email } : {}),
      ...(SITE.address ? { address: SITE.address } : {}),
      ...(SITE.mapUrl ? { hasMap: SITE.mapUrl } : {}),
      ...(origin ? { url: abs("/"), logo: abs("/icon-512.png"), image: abs("/og-image.jpg") } : {}),
    });
  }
  if (route.crumbs.length > 1) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: route.crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        ...(origin ? { item: abs(c.path) } : {}),
      })),
    });
  }
  if (route.faqs?.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: route.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  if (route.kind === "article") {
    const a = articleBySlug(route.article);
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.summary,
      datePublished: a.date,
      author: { "@type": "Organization", name: SITE.brandName },
      publisher: { "@type": "Organization", name: SITE.brandName },
      ...(origin ? { mainEntityOfPage: abs(route.path) } : {}),
    });
  }
  return blocks;
}

// origin: the site's public address without a trailing slash ("" when it is not known yet).
// modules: built script files this page needs (see pageModules below).
export function headTags({ origin = "", route = routeForPath("/"), modules = [] } = {}) {
  const abs = (p) => `${origin}${p}`;
  const canonical = origin && !route.noindex ? abs(route.path) : "";
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.noindex && `<meta name="robots" content="noindex" />`,
    canonical && `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="${route.kind === "article" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${esc(SITE.brandName)}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    canonical && `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(abs("/og-image.jpg"))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SITE.brandName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(abs("/og-image.jpg"))}" />`,
    ...structuredData(route, origin).map(json),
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

// The built script files one page needs, read from Vite's build manifest (dist/.vite/manifest.json).
// Naming them in the HTML lets the browser fetch them together with the main script.
export function pageModules(manifest = {}, route) {
  const found = new Set();
  const add = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry || found.has(chunk.file)) return;
    found.add(chunk.file);
    (chunk.imports || []).forEach(add);
  };
  if (route?.source) add(route.source);
  return [...found].map((file) => `/${file}`);
}

export const robotsTxt = (origin) => `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`;

export function sitemapXml(origin) {
  const urls = ROUTES.filter((r) => !r.noindex)
    .map((r) => {
      const priority = r.path === "/" ? "1.0" : r.kind === "service" ? "0.7" : r.kind === "legal" ? "0.3" : "0.8";
      return `  <url><loc>${origin}${r.path}</loc><changefreq>monthly</changefreq><priority>${priority}</priority></url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
