import path from "node:path";
import { fileURLToPath } from "node:url";

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = path.resolve(SERVER_DIR, "..");
export const DIST_DIR = path.join(ROOT_DIR, "dist");
export const DATA_DIR = path.join(SERVER_DIR, "data");
export const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.jsonl");
export const PORT = process.env.PORT || 3001;
export const IS_PRODUCTION = process.env.NODE_ENV === "production";
