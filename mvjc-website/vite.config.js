import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE } from "./src/config/site.js";
import { applyHead, pageForPath } from "./shared/seo.js";

// Fills index.html from the site config: head tags (title, description, Open Graph, structured
// data) and the no-JavaScript message. The server refreshes the head tags per page (server/app.js).
function siteHtml() {
  const origin = SITE.url ? SITE.url.replace(/\/$/, "") : "";
  const noscript = `${SITE.brandName}. ${SITE.tagline}. This website needs JavaScript to run. Call or WhatsApp us on <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.`;
  return {
    name: "mvjc-site-html",
    // In development the address is known, so each page gets its own tags (and photo preload).
    // The build writes the Home tags; the server swaps them per request (server/app.js).
    transformIndexHtml: (html, ctx) =>
      applyHead(html, { origin, page: pageForPath((ctx.originalUrl || "/").split(/[?#]/)[0]) }).replace("%NOSCRIPT%", noscript),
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
  plugins: [react(), siteHtml(), precompress()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@shared": fileURLToPath(new URL("./shared", import.meta.url)),
    },
  },
  build: { manifest: true }, // lists each page's script file for the server (server/app.js)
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
