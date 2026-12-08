import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

// Compression without an extra dependency. The build writes a .br and a .gz copy next to every
// text file in dist (see vite.config.js); this serves the copy the browser accepts.
const TEXT_FILE = /\.(js|css|svg|json|webmanifest|txt|xml)$/;

const pick = (req) => {
  const accepts = String(req.headers["accept-encoding"] || "");
  if (/\bbr\b/.test(accepts)) return { ext: "br", name: "br" };
  if (/\bgzip\b/.test(accepts)) return { ext: "gz", name: "gzip" };
  return null;
};

export function precompressed(root) {
  return (req, res, next) => {
    if ((req.method !== "GET" && req.method !== "HEAD") || !TEXT_FILE.test(req.path)) return next();
    const enc = pick(req);
    const file = path.join(root, path.normalize(decodeURIComponent(req.path)));
    if (!enc || !file.startsWith(root + path.sep) || !fs.existsSync(`${file}.${enc.ext}`)) return next();
    res.set({
      "Content-Encoding": enc.name,
      Vary: "Accept-Encoding",
      "Cache-Control": /[\\/](assets|fonts)[\\/]/.test(file) ? "public, max-age=31536000, immutable" : "public, max-age=3600",
    });
    res.type(path.extname(file));
    res.sendFile(`${file}.${enc.ext}`);
  };
}

// For the HTML page, which is built per request and cached by the caller.
export function sendCompressed(req, res, cache, key, html) {
  const enc = pick(req);
  res.set({ "Cache-Control": "no-cache", Vary: "Accept-Encoding" }).type("html");
  if (!enc) return res.send(html);
  const id = `${key}|${enc.ext}`;
  if (!cache.has(id)) cache.set(id, enc.ext === "br" ? zlib.brotliCompressSync(html) : zlib.gzipSync(html));
  res.set("Content-Encoding", enc.name).send(cache.get(id));
}
