import fs from "node:fs";
import path from "node:path";
import express from "express";
import { DIST_DIR, IS_PRODUCTION } from "./config.js";
import enquiryRouter from "./routes/enquiry.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));

  app.use("/api/enquiry", enquiryRouter);
  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  // In production, serve the built React app with a fallback to index.html
  // so client-side routes such as /services and /contact work on refresh.
  if (IS_PRODUCTION && fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR, { maxAge: "1h" }));
    app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(path.join(DIST_DIR, "index.html")));
  }

  app.use((_req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}
