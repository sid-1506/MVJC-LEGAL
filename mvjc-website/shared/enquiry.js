// Enquiry rules shared by the website (src/) and the API (server/), so the dropdown options and
// the server-side checks can never drift apart. Never PAN, Aadhaar or documents.
import { SERVICE_TITLES } from "../src/config/site.js";

export const BUSINESS_TYPES = [
  "First-time entrepreneur",
  "Startup",
  "MSME / SME",
  "Mid-size or large company",
  "Institution / trust / society",
  "Other",
];

// "What you need": every service group from src/config/site.js, plus a fallback.
export const NOT_SURE = "Not sure yet";
export const NEEDS = [...SERVICE_TITLES, NOT_SURE];

// Where an enquiry came from. The full form asks for every field; the agent popup asks for
// name, phone and service only.
export const SOURCES = ["enquiry-form", "health-check", "agent-popup"];
export const DEFAULT_SOURCE = "enquiry-form";

// Maximum length kept for each text field.
export const FIELD_LIMITS = { name: 100, phone: 20, email: 120, city: 80, businessType: 60, need: 60, details: 400 };

export const PHONE_PATTERN = /^[+0-9 ()-]{8,20}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Indian mobile number: ten digits starting 6 to 9, with an optional +91 / 91 / 0 in front.
export function normaliseIndianMobile(value) {
  const digits = String(value || "").replace(/\D/g, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : null;
}

export const EMPTY_ENQUIRY = { name: "", phone: "", email: "", city: "", businessType: "", need: "", consent: false };

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Checks one enquiry. Returns { errors } keyed by field name (empty when everything is fine).
// Used by the browser for inline messages and by the server before saving.
export function checkEnquiry(body = {}) {
  const source = SOURCES.includes(body.source) ? body.source : DEFAULT_SOURCE;
  const short = source === "agent-popup";
  const enquiry = {
    name: clean(body.name, FIELD_LIMITS.name),
    phone: clean(body.phone, FIELD_LIMITS.phone),
    email: clean(body.email, FIELD_LIMITS.email),
    city: clean(body.city, FIELD_LIMITS.city),
    businessType: clean(body.businessType, FIELD_LIMITS.businessType),
    need: clean(body.need, FIELD_LIMITS.need),
    details: clean(body.details, FIELD_LIMITS.details),
    consent: body.consent === true,
    source,
  };

  const errors = {};
  if (enquiry.name.length < 2) errors.name = "Please enter your name.";
  if (short) {
    if (!normaliseIndianMobile(enquiry.phone)) errors.phone = "Please enter a 10-digit Indian mobile number.";
  } else if (!PHONE_PATTERN.test(enquiry.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!short) {
    if (!EMAIL_PATTERN.test(enquiry.email)) errors.email = "Please enter a valid email address.";
    if (!enquiry.city) errors.city = "Please enter your city.";
    if (!BUSINESS_TYPES.includes(enquiry.businessType)) errors.businessType = "Please choose a business type.";
  }
  if (!NEEDS.includes(enquiry.need)) errors.need = short ? "Please choose a service." : "Please choose what you need.";
  if (!enquiry.consent) errors.consent = "Please tick the box so we can contact you.";

  return { enquiry, errors };
}

// Returns { enquiry } with cleaned values, or { error, errors } with messages for the visitor.
export function validateEnquiry(body = {}) {
  const { enquiry, errors } = checkEnquiry(body);
  const first = Object.values(errors)[0];
  if (first) return { error: first, errors };
  return { enquiry };
}
