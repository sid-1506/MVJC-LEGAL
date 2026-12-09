// The one place for the brand, contact details, fixed wording, WhatsApp messages and timings.
// Components never hardcode a phone number, a service list or a disclaimer; they read from here
// (services: src/data/catalogue.js). Wording marked "brief" is the client's final copy from
// "MVJC Website Brief for Developer" (9 Dec 2026). Anything not yet supplied is null with a
// TODO comment, and the parts of the site that need it stay hidden until it is filled in.
// Plain JavaScript with no imports, so the server and the build can read it too.

export const SITE = {
  brandName: "MVJC Legal & Business Consultancy",
  shortName: "MVJC",
  meaning: "Mastery. Vision. Justice. Clarity.", // brief: the name's expansion, shown on every page
  tagline: "Your Business. Your Vision. Our Clarity.", // brief: the only tagline
  secondaryLine: "From Incorporation to Compliance, We Guide Every Step.", // brief: About page and footer
  // brief: the brand description, used in the footer and on About
  description:
    "MVJC simplifies the legal journey of a business through professional guidance, documentation, registrations, licensing and compliance support, delivered with a network of qualified advocates, Chartered Accountants and Company Secretaries.",

  phone: "+91 96991 84767",
  phoneHref: "+919699184767", // used as tel:+919699184767
  whatsappNumber: "919699184767", // digits only, with country code

  email: null, // TODO: client to provide (header strip, footer, Contact)
  address: null, // TODO: client to provide (footer, Contact, About, structured data)
  mapUrl: null, // TODO: client to provide the Google Maps link for the office (footer, Contact)
  mapEmbedUrl: null, // TODO: client to provide the Google Maps embed address (Contact)
  hours: null, // TODO: client to provide office hours (Contact)
  responseTime: null, // TODO: client to confirm, e.g. "We reply within one working day." (Contact)
  url: null, // TODO: client to provide the live web address, e.g. "https://www.example.com"
  careersUrl: null, // TODO: optional Careers page (brief, section 6); the footer link stays hidden until set
};

// brief, section 9: footer disclaimer, on every page and under every enquiry form.
export const FOOTER_DISCLAIMER =
  "MVJC is a private consultancy and is not affiliated with any government department. Government fees are charged as applicable and are separate from our professional fees.";

// brief, section 9: first-visit disclaimer. Suggested text, to be finalised by an advocate.
export const DISCLAIMER_POPUP = {
  title: "Disclaimer",
  text: "MVJC is a business registration, documentation and compliance consultancy. It is not a law firm and does not solicit legal work. Legal services are provided by independent advocates and regulated professional services by qualified professionals engaged as required. Information on this website is for general information only and is not legal advice. By clicking 'I Agree' you confirm that you are visiting this site of your own accord.",
  agree: "I Agree",
  leave: "Leave",
  storageKey: "mvjc:disclaimer-agreed", // localStorage: shown again only if the visitor has not agreed
};

// brief, section 9: consent line on every form (the box is never pre-ticked).
export const CONSENT_TEXT = "I agree to be contacted by MVJC by phone, email or WhatsApp about my enquiry.";

// brief, section 5: the note on every service page.
export const FEES_NOTE = {
  title: "Government fees and professional fees",
  text: "Government fees are set and collected by the authority concerned and are charged as applicable. Our professional fee is for preparing, filing and following up the work. The two are shown separately in your written quote.",
};

// Prefilled WhatsApp messages. {page} is the page's name (brief, section 7).
export const WHATSAPP_MESSAGES = {
  general: "Hi, I'd like to know about MVJC's services.",
  page: "Hi, I'd like to know about {page}.",
  healthCheck: "Hi MVJC, I took the business health check on your website.\n{answers}\nI may need: {services}. Please guide me.",
};

// Agent popup: opens this long after the loading screen and the disclaimer, and again this long after it is closed.
export const POPUP_INTERVAL_MS = 15000;
export const POPUP = {
  intervalMs: POPUP_INTERVAL_MS,
  typingMs: 800, // "typing…" indicator before the message
  message: "Namaste! 👋 Need help registering or protecting your business? Share your number and our team will call you back.",
  storageKey: "mvjc:popup-submitted", // localStorage: set after a successful submission, the popup then stops for good
};

// Loading screen: shown each time the site is opened or refreshed (not when moving between its pages).
export const LOADING = { totalMs: 2300 }; // logo 0.8s, stamp 1s, then the screen lifts

// Google Analytics 4 (brief, section 7). While the ID is null nothing is loaded, no cookie is set
// and so no cookie banner is shown. Once set, analytics loads only after the visitor accepts.
export const ANALYTICS = {
  ga4Id: null, // TODO: client to provide, e.g. "G-XXXXXXXXXX"
  storageKey: "mvjc:cookie-choice", // localStorage: "accepted" or "declined"
};

// Google Reviews (brief, section 7). Shown only once the firm's Google Business Profile exists.
export const GOOGLE_REVIEWS = {
  rating: null, // TODO: the profile's average rating, e.g. 4.8
  count: null, // TODO: number of reviews
  url: null, // TODO: link to the reviews on Google
};

// Trust strip under the hero (brief, section 3.2): real figures only. The strip is hidden while this is empty.
// Shape: { value: "500+", label: "businesses served" }
export const TRUST_FIGURES = []; // TODO: client to confirm real figures

// Real client testimonials only, with written consent (brief, section 3.8). Hidden while empty.
// Shape: { quote, name, business, city, service }
export const TESTIMONIALS = [];

// About page (brief, section 6). Each block is hidden until the client provides it.
export const ABOUT = {
  founder: null, // TODO: { name, role, message: [paragraphs], photo: "/images/...", signature: "/images/..." }
  mission: null, // TODO: two short lines
  vision: null, // TODO: two short lines
  team: [], // TODO: [{ name, role, qualifications, years, photo }]
  figures: [], // TODO: real figures only: [{ value, label }] (years in operation, clients served, ...)
  officePhotos: [], // TODO: [{ src, alt }]
};
