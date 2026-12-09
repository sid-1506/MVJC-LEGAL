// Enquiry rules shared by the website (src/) and the API (server/), so the dropdown options and
// the server-side checks can never drift apart. Never PAN, Aadhaar or documents.
import { CATEGORY_NAMES, SERVICES } from "../src/data/catalogue.js";

export const BUSINESS_TYPES = [
  "First-time entrepreneur",
  "Startup",
  "MSME / SME",
  "Mid-size or large company",
  "Institution / trust / society",
  "Other",
];

// "Service needed": the eight categories (brief, section 6) and every service name, so a form on
// a service page can arrive with its own service selected. The dropdown shows the categories.
export const NOT_SURE = "Not sure yet";
export const NEEDS = [...CATEGORY_NAMES, ...SERVICES.map((s) => s.title), NOT_SURE];
export const NEED_OPTIONS = [...CATEGORY_NAMES, NOT_SURE];

// The visitor's own preference; it is not a promise of availability.
export const CONTACT_TIMES = ["Morning", "Afternoon", "Evening", "Any time"];
export const CONSULT_MODES = ["Phone call", "Video call", "Office visit"];
export const CONSULT_SLOTS = ["Morning", "Afternoon", "Evening"];

// Which fields each form asks for. `source` says which form an enquiry came from.
//   quick         hero quick enquiry and the agent popup: name, phone, service
//   short         forms on Home, category, service and journey pages (brief, sections 3.11 and 5)
//   full          the Contact page form (brief, section 6)
//   consultation  the booking page (brief, section 6)
const PROFILES = {
  quick: { required: ["name", "phone", "need"] },
  short: { required: ["name", "phone", "email", "city", "need"] },
  full: { required: ["name", "phone", "email", "city", "businessType", "need"] },
  consultation: { required: ["name", "phone", "email", "need", "date", "slot", "mode"] },
};
export const SOURCES = {
  "quick-enquiry": "quick",
  "agent-popup": "quick",
  "enquiry-form": "short",
  "health-check": "short",
  "contact-form": "full",
  consultation: "consultation",
};
export const DEFAULT_SOURCE = "enquiry-form";

// Maximum length kept for each text field.
export const FIELD_LIMITS = {
  name: 100, phone: 20, email: 120, city: 80, businessType: 60, need: 120, contactTime: 20,
  message: 600, details: 600, page: 200, date: 10, slot: 20, mode: 20,
};

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DAYS_AHEAD = 90;

// Indian mobile number: ten digits starting 6 to 9, with an optional +91 / 91 / 0 in front (brief, section 7).
export function normaliseIndianMobile(value) {
  const digits = String(value || "").replace(/\D/g, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : null;
}

// Today's date in India, as YYYY-MM-DD.
export const todayInIndia = (now = new Date()) =>
  new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

export const EMPTY_ENQUIRY = {
  name: "", phone: "", email: "", city: "", businessType: "", need: "", contactTime: "", message: "",
  date: "", slot: "", mode: "", consent: false,
};

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Checks one enquiry. Returns { enquiry, errors, spam }: cleaned values, messages keyed by field
// name (empty when everything is fine) and whether the hidden spam-trap field was filled in.
// Used by the browser for inline messages and by the server before saving.
export function checkEnquiry(body = {}) {
  const source = SOURCES[body.source] ? body.source : DEFAULT_SOURCE;
  const profile = PROFILES[SOURCES[source]];
  const enquiry = { source };
  for (const key of Object.keys(FIELD_LIMITS)) enquiry[key] = clean(body[key], FIELD_LIMITS[key]);
  enquiry.consent = body.consent === true;
  // Spam protection: a field people never see (named "company_website") must stay empty.
  const spam = typeof body.company_website === "string" && body.company_website.trim() !== "";

  const errors = {};
  const needs = (f) => profile.required.includes(f);
  if (enquiry.name.length < 2) errors.name = "Please enter your name.";
  if (!normaliseIndianMobile(enquiry.phone)) errors.phone = "Please enter a 10-digit Indian mobile number.";
  if ((needs("email") || enquiry.email) && !EMAIL_PATTERN.test(enquiry.email)) errors.email = "Please enter a valid email address.";
  if (needs("city") && !enquiry.city) errors.city = "Please enter your city.";
  if (needs("businessType") && !BUSINESS_TYPES.includes(enquiry.businessType)) errors.businessType = "Please choose a type of business.";
  if (!NEEDS.includes(enquiry.need)) errors.need = "Please choose the service you need.";
  if (enquiry.contactTime && !CONTACT_TIMES.includes(enquiry.contactTime)) errors.contactTime = "Please choose a time.";
  if (needs("date")) {
    const gap = DATE_PATTERN.test(enquiry.date) ? daysBetween(todayInIndia(), enquiry.date) : NaN;
    if (!(gap >= 0 && gap <= MAX_DAYS_AHEAD)) errors.date = "Please choose a date from today onwards.";
  }
  if (needs("slot") && !CONSULT_SLOTS.includes(enquiry.slot)) errors.slot = "Please choose a time slot.";
  if (needs("mode") && !CONSULT_MODES.includes(enquiry.mode)) errors.mode = "Please choose how you would like to talk.";
  if (!enquiry.consent) errors.consent = "Please tick the box so we can contact you.";

  return { enquiry, errors, spam };
}

// Returns { enquiry, spam } with cleaned values, or { error, errors } with messages for the visitor.
export function validateEnquiry(body = {}) {
  const { enquiry, errors, spam } = checkEnquiry(body);
  const first = Object.values(errors)[0];
  if (first) return { error: first, errors };
  return { enquiry, spam };
}
