import { Router } from "express";
import { SITE } from "../../src/config/site.js";
import { PAGES } from "../../src/config/navigation.js";

// robots.txt and sitemap.xml. They use SITE.url when the client has provided the live address;
// until then they use the address the request arrived on, so they are always correct.
const router = Router();

const origin = (req) => (SITE.url || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");

router.get("/robots.txt", (req, res) => {
  res.type("text/plain").send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin(req)}/sitemap.xml\n`);
});

router.get("/sitemap.xml", (req, res) => {
  const base = origin(req);
  const urls = Object.values(PAGES)
    .map((p) => `  <url><loc>${base}${p.path}</loc><changefreq>monthly</changefreq><priority>${p.path === "/" ? "1.0" : "0.8"}</priority></url>`)
    .join("\n");
  res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
});

export default router;
