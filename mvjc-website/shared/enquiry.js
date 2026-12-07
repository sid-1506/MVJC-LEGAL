// Enquiry form rules shared by the website (src/) and the API (server/), so the
// dropdown options and the server-side checks can never drift apart.
// Only the fields the brief allows (Section 4.4). Never PAN, Aadhaar or documents.

export const BUSINESS_TYPES = [
  "First-time entrepreneur",
  "Startup",
  "MSME / SME",
  "Mid-size or large company",
  "Institution / trust / society",
  "Other",
];

export const NEEDS = [
  "Business setup & registration",
  "Sector licence",
  "Compliance management",
  "Business advisory",
  "Not sure yet",
];

// Maximum length kept for each text field.
export const FIELD_LIMITS = { name: 100, phone: 20, email: 120, city: 80, businessType: 60, need: 60 };

export const PHONE_PATTERN = /^[+0-9 ()-]{8,20}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMPTY_ENQUIRY = { name: "", phone: "", email: "", city: "", businessType: "", need: "", consent: false };

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Returns { enquiry } with cleaned values, or { error } with a message for the visitor.
export function validateEnquiry(body = {}) {
  const enquiry = {
    name: clean(body.name, FIELD_LIMITS.name),
    phone: clean(body.phone, FIELD_LIMITS.phone),
    email: clean(body.email, FIELD_LIMITS.email),
    city: clean(body.city, FIELD_LIMITS.city),
    businessType: clean(body.businessType, FIELD_LIMITS.businessType),
    need: clean(body.need, FIELD_LIMITS.need),
    consent: body.consent === true,
  };

  if (!enquiry.name || !PHONE_PATTERN.test(enquiry.phone) || !EMAIL_PATTERN.test(enquiry.email) || !enquiry.city) {
    return { error: "Please check your name, phone, email and city." };
  }
  if (!BUSINESS_TYPES.includes(enquiry.businessType) || !NEEDS.includes(enquiry.need)) {
    return { error: "Please choose a business type and what you need." };
  }
  if (!enquiry.consent) {
    return { error: "Please accept the privacy notice to send your enquiry." };
  }
  return { enquiry };
}
