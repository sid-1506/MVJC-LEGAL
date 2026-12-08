import fs from "node:fs";
import path from "node:path";
import express from "express";
import { DIST_DIR, IS_PRODUCTION } from "./config.js";
import enquiryRouter from "./routes/enquiry.js";
import seoRouter from "./routes/seo.js";
import { SITE } from "../src/config/site.js";
import { applyHead, pageForPath } from "../shared/seo.js";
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
        maxAge: "1h",
        setHeaders(res, file) {
          // Hashed build files and fonts never change, so browsers can keep them.
          if (/[\\/](assets|fonts)[\\/]/.test(file)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        },
      })
    );
    // Every page gets its own title, description, canonical link and Open Graph tags in the
    // HTML itself. The public address is SITE.url once the client provides it; until then it
    // is the address the request arrived on.
    const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
    // Each page is its own script file. Naming it in the HTML lets the browser fetch it together
    // with the main script instead of one round trip later.
    const manifestFile = path.join(DIST_DIR, ".vite", "manifest.json");
    const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
    const modulesFor = (page) => {
      const found = new Set();
      const add = (key) => {
        const chunk = manifest[key];
        if (!chunk || chunk.isEntry || found.has(chunk.file)) return;
        found.add(chunk.file);
        (chunk.imports || []).forEach(add);
      };
      if (page.source) add(page.source);
      return [...found].map((file) => `/${file}`);
    };
    const rendered = new Map();
    app.get(/^\/(?!api\/).*/, (req, res) => {
      const origin = (SITE.url || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");
      const page = pageForPath(req.path);
      const key = `${origin}${page.path}`;
      if (rendered.size > 256) rendered.clear(); // the key includes the Host header, so keep the cache bounded
      if (!rendered.has(key)) rendered.set(key, applyHead(template, { origin, page, modules: modulesFor(page) }));
      sendCompressed(req, res, rendered, key, rendered.get(key));
    });
  }

  app.use((_req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}
