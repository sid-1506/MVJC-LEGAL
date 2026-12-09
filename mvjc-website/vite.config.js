import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE } from "./src/config/site.js";
import { NOT_FOUND, ROUTES } from "./shared/routes.js";
import { applyHead, pageModules, robotsTxt, routeForPath, sitemapXml } from "./shared/seo.js";

// The site's public address, without a trailing slash: SITE.url once the client provides it; on
// Vercel, the project's live address (Vercel sets this variable during the build); otherwise "".
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const ORIGIN = (SITE.url || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/$/, "");

// Fills index.html from the site config: head tags (title, description, Open Graph, structured
// data) and the no-JavaScript message.
function siteHtml() {
  const noscript = `${SITE.brandName}. ${SITE.tagline}. This website needs JavaScript to run. Call or WhatsApp us on <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.`;
  return {
    name: "mvjc-site-html",
    // In development the address is known, so each page gets its own tags (and photo preload).
    // The build writes the Home tags here; staticPages() below then writes every page's own file.
    transformIndexHtml: (html, ctx) =>
      applyHead(html, { origin: ORIGIN, route: routeForPath((ctx.originalUrl || "/").split(/[?#]/)[0]) }).replace("%NOSCRIPT%", noscript),
  };
}

// After the build, writes one HTML file per page, each with its own head tags: dist/index.html
// for Home and dist/<address>.html for the rest (dist/about.html, dist/services/<category>.html,
// dist/services/<category>/<service>.html), plus dist/404.html. Vercel serves /about from
// about.html (vercel.json: cleanUrls) and 404.html for any other address, so every page works
// on refresh without the Express server. When the public address is known at build time it also
// writes robots.txt and sitemap.xml. The Express server (npm start) fills the head tags per request instead.
function staticPages() {
  let outDir = "dist";
  return {
    name: "mvjc-static-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const home = path.join(outDir, "index.html");
      if (!fs.existsSync(home)) return;
      const template = fs.readFileSync(home, "utf8");
      const manifestFile = path.join(outDir, ".vite", "manifest.json");
      const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
      const write = (file, route) => {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, applyHead(template, { origin: ORIGIN, route, modules: pageModules(manifest, route) }));
      };
      for (const route of ROUTES) write(route.path === "/" ? home : path.join(outDir, `${route.path}.html`), route);
      write(path.join(outDir, "404.html"), NOT_FOUND);
      if (ORIGIN) {
        fs.writeFileSync(path.join(outDir, "robots.txt"), robotsTxt(ORIGIN));
        fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml(ORIGIN));
      }
    },
  };
}

// After the build, writes a Brotli (.br) and a gzip (.gz) copy next to every text file in dist.
// The server sends whichever the browser accepts (server/lib/compress.js). Uses Node's own zlib.
function precompress() {
  const TEXT_FILE = /\.(js|css|svg|json|webmanifest|txt|xml)$/;
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  let outDir = "dist";
  return {
    name: "mvjc-precompress",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!fs.existsSync(outDir)) return;
      for (const file of walk(outDir).filter((f) => TEXT_FILE.test(f))) {
        const data = fs.readFileSync(file);
        fs.writeFileSync(`${file}.br`, zlib.brotliCompressSync(data, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }));
        fs.writeFileSync(`${file}.gz`, zlib.gzipSync(data, { level: 9 }));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), siteHtml(), staticPages(), precompress()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@shared": fileURLToPath(new URL("./shared", import.meta.url)),
    },
  },
  build: { manifest: true }, // lists each page's script file (staticPages above, server/app.js)
  server: {
    port: 3000,
    strictPort: true,
    proxy: { "/api": "http://localhost:3001" },
  },
  preview: {
    port: 3000,
    proxy: { "/api": "http://localhost:3001" },
  },
});
