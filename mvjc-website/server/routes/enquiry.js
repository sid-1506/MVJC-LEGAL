import { Router } from "express";
import { validateEnquiry } from "../../shared/enquiry.js";
import { saveEnquiry } from "../lib/enquiry-store.js";

// POST /api/enquiry. Accepts every form on the site; shared/enquiry.js says which fields each
// one needs (by `source`). PAN, Aadhaar and documents are never accepted.
const router = Router();

router.post("/", (req, res) => {
  const { enquiry, spam, error, errors } = validateEnquiry(req.body || {});
  if (error) return res.status(400).json({ error, errors });
  // Spam trap filled in: answer as if it worked, but keep nothing.
  if (spam) return res.status(201).json({ ok: true });
  saveEnquiry(enquiry);
  // Log where the enquiry came from, without any personal details.
  console.log(`[enquiry] source=${enquiry.source} need="${enquiry.need}" page="${enquiry.page}"`);
  return res.status(201).json({ ok: true });
});

export default router;
