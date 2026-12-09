import { Router } from "express";
import { SITE } from "../../src/config/site.js";
import { robotsTxt, sitemapXml } from "../../shared/seo.js";

// robots.txt and sitemap.xml. They use SITE.url when the client has provided the live address;
// until then they use the address the request arrived on, so they are always correct.
const router = Router();

const origin = (req) => (SITE.url || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");

router.get("/robots.txt", (req, res) => res.type("text/plain").send(robotsTxt(origin(req))));
router.get("/sitemap.xml", (req, res) => res.type("application/xml").send(sitemapXml(origin(req))));

export default router;
