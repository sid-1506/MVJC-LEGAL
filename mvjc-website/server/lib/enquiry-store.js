import fs from "node:fs";
import { DATA_DIR, ENQUIRIES_FILE } from "../config.js";

// Appends one enquiry per line (JSON Lines) to server/data/enquiries.jsonl (git-ignored).
export function saveEnquiry(enquiry) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const record = { ...enquiry, receivedAt: new Date().toISOString() };
  fs.appendFile(ENQUIRIES_FILE, JSON.stringify(record) + "\n", (err) => {
    if (err) console.error("Could not save enquiry:", err.message);
  });
}
