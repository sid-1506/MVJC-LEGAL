import { Router } from "express";
import { validateEnquiry } from "../../shared/enquiry.js";
import { saveEnquiry } from "../lib/enquiry-store.js";

// POST /api/enquiry. Accepts the full enquiry form (source "enquiry-form" or "health-check")
// and the short agent popup (source "agent-popup"). PAN, Aadhaar and documents are never accepted.
const router = Router();

router.post("/", (req, res) => {
  const { enquiry, error, errors } = validateEnquiry(req.body || {});
  if (error) return res.status(400).json({ error, errors });
  saveEnquiry(enquiry);
  // Log where the enquiry came from, without any personal details.
  console.log(`[enquiry] source=${enquiry.source} need="${enquiry.need}"`);
  return res.status(201).json({ ok: true });
});

export default router;
