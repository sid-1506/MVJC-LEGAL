import { Router } from "express";
import { validateEnquiry } from "../../shared/enquiry.js";
import { saveEnquiry } from "../lib/enquiry-store.js";

// POST /api/enquiry. Collects only the fields the brief allows (Section 4.4);
// PAN, Aadhaar and documents are never accepted here.
const router = Router();

router.post("/", (req, res) => {
  const { enquiry, error } = validateEnquiry(req.body || {});
  if (error) return res.status(400).json({ error });
  saveEnquiry(enquiry);
  return res.status(201).json({ ok: true });
});

export default router;
