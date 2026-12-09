import fs from "node:fs";
import path from "node:path";
import express from "express";
import { DIST_DIR, IS_PRODUCTION } from "./config.js";
import enquiryRouter from "./routes/enquiry.js";
import seoRouter from "./routes/seo.js";
import { SITE } from "../src/config/site.js";
import { applyHead, pageModules, routeForPath } from "../shared/seo.js";
import { precompressed, sendCompressed } from "./lib/compress.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", true); // so robots.txt and sitemap.xml see the public https address behind a proxy
  app.use(express.json({ limit: "10kb" }));

  app.use("/api/enquiry", enquiryRouter);
  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.use(seoRouter); // /robots.txt and /sitemap.xml

  // In production, serve the built React app with a fallback to index.html
  // so client-side routes such as /services and /contact work on refresh.
  if (IS_PRODUCTION && fs.existsSync(DIST_DIR)) {
    app.use(precompressed(DIST_DIR)); // .br / .gz copies written by the build
    app.use(
      express.static(DIST_DIR, {
        index: false, // index.html is sent by the handler below, with that page's head tags
        redirect: false, // dist/services/ is a folder of pages for static hosts; never add a slash
        maxAge: "1h",
        setHeaders(res, file) {
          // Hashed build files and fonts never change, so browsers can keep them.
          if (/[\\/](assets|fonts)[\\/]/.test(file)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        },
      })
    );
    // Every page gets its own title, description, canonical link, Open Graph tags and structured
    // data in the HTML itself (shared/routes.js, shared/seo.js); unknown addresses get the 404 page. The public address is SITE.url once the client provides it; until then it
    // is the address the request arrived on.
    const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
    // Each page is its own script file, named in the HTML so it loads with the main script.
    const manifestFile = path.join(DIST_DIR, ".vite", "manifest.json");
    const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
    const rendered = new Map();
    app.get(/^\/(?!api\/).*/, (req, res) => {
      const origin = (SITE.url || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");
      const route = routeForPath(req.path);
      const key = `${origin}${route.path}`;
      if (rendered.size > 512) rendered.clear(); // the key includes the Host header, so keep the cache bounded
      if (!rendered.has(key)) rendered.set(key, applyHead(template, { origin, route, modules: pageModules(manifest, route) }));
      if (route.kind === "notFound") res.status(404);
      sendCompressed(req, res, rendered, key, rendered.get(key));
    });
  }

  app.use((_req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}
