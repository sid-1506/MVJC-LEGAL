// Home page content. Real facts only: no invented counts, years, ratings or penalty amounts.
// Services, stats and contact details live in src/config/site.js; the hero photograph is in
// src/data/heroes.js.

export const HERO = {
  lines: ["From Business", "Formation To", "Business Growth"],
  sub: "We help entrepreneurs and companies set up, license and run their business compliantly, from the first registration to long-term growth, with one accountable team.",
  caption: "Formation · Registration · Growth",
};

// Rotating question in the hero, each with a general, factual consequence.
export const WARNING_QUESTIONS = [
  { question: "Is your business registered?", chip: "Without registration, a business has no legal identity separate from its owner" },
  { question: "Is your brand name protected by a trademark?", chip: "Unregistered brand names can be claimed by someone else" },
  { question: "Are your GST returns filed on time?", chip: "Late GST filing attracts late fees and interest" },
  { question: "Does your food business have an FSSAI licence?", chip: "Running a food business without FSSAI registration is an offence" },
  { question: "Is your company's ROC annual filing done?", chip: "Missed ROC filings can lead to penalties and director disqualification" },
  { question: "Is your LLP compliant this year?", chip: "Late LLP annual filings attract additional fees" },
];

// "Check your business in 30 seconds". `gapWhen` is the answer that means help may be needed;
// `service` is the id of the matching service group in src/config/site.js.
// `askIf` shows a question only after a given answer to an earlier one.
export const HEALTH_CHECK = [
  { id: "registered", question: "Is your business registered?", gapWhen: "no", service: "setup", label: "Business registered" },
  { id: "gst", question: "Do you have GST registration?", gapWhen: "no", service: "gst", label: "GST registration" },
  { id: "trademark", question: "Is your brand name trademarked?", gapWhen: "no", service: "trademark", label: "Brand name trademarked" },
  { id: "food", question: "Do you sell or serve food?", label: "Sells or serves food" },
  { id: "fssai", question: "Do you have an FSSAI registration or licence?", askIf: { id: "food", answer: "yes" }, gapWhen: "no", service: "licensing", label: "FSSAI registration" },
  { id: "compliance", question: "Are your yearly compliance filings done?", gapWhen: "no", service: "compliance", label: "Yearly filings done" },
];

export const RISK_LEVELS = [
  { max: 0, key: "low", label: "Low", fill: 0.18, text: "You look well covered. A yearly review keeps it that way." },
  { max: 2, key: "medium", label: "Medium", fill: 0.58, text: "A few gaps to close. They are simple to fix when handled early." },
  { max: 99, key: "high", label: "High", fill: 1, text: "Several gaps to close. It is worth speaking to us soon." },
];

// Trust words marquee. `check` adds a tick after the word.
export const TRUST_WORDS = [
  { text: "Registered", check: true },
  { text: "Verified" },
  { text: "Compliant" },
  { text: "Protected" },
  { text: "Trademark ™" },
  { text: "® Registered" },
  { text: "GST Ready" },
  { text: "FSSAI Licensed" },
  { text: "ROC Compliant" },
];

// About statement. Words between asterisks are set in the italic accent face.
export const STATEMENT =
  "At MVJC, we make starting and running a business *simple.* One accountable team for registrations, licences and compliance, specialist desks for regulated sectors, and support that continues *after* the work is done.";

export const ABOUT_FACTS = [
  { value: "7", text: "sector desks for regulated industries" },
  { value: "1", text: "Relationship Manager for every client" },
];

// "What happens if you skip it?" General consequences only.
export const RISKS = [
  { id: "trademark", title: "Brand / Trademark", icon: "search", text: "Unregistered brand names can be claimed by someone else.", cta: "Protect my brand", service: "trademark" },
  { id: "gst", title: "GST", icon: "invoice", text: "Late GST filing attracts late fees and interest.", cta: "Sort out my GST", service: "gst" },
  { id: "roc", title: "ROC compliance", icon: "calendar", text: "Missed ROC filings can lead to penalties and director disqualification.", cta: "Get compliant", service: "compliance" },
  { id: "fssai", title: "FSSAI", icon: "chef", text: "Running a food business without FSSAI registration is an offence.", cta: "Get my FSSAI licence", service: "licensing" },
];

// What M, V, J and C stand for.
export const MEANING = [
  { letter: "M", word: "Mastery", text: "Expert handling of every registration and filing." },
  { letter: "V", word: "Vision", text: "Planning your business structure for long-term growth." },
  { letter: "J", word: "Journey", text: "One team with you from formation to growth." },
  { letter: "C", word: "Clarity", text: "Simple steps, clear timelines, no confusion." },
];

// "Our Pillars." advantage grid.
export const PILLARS = [
  { title: "One Relationship Manager", text: "One person who knows your business handles setup, licences and compliance." },
  { title: "30·15·7 Reminders", text: "Reminders 30, 15 and 7 days before every due date on your compliance calendar." },
  { title: "CA · CS · Legal Support", text: "Chartered Accountant, Company Secretary and legal professional support, coordinated for you." },
  { title: "7 Sector Desks", text: "Food, hospitality, pharma, cosmetics, real estate, manufacturing and import-export." },
];

// Professional support strip. Service level only: no named profiles.
export const PROFESSIONALS = [
  { title: "Chartered Accountant", icon: "invoice", text: "GST, tax registrations and the financial side of your filings." },
  { title: "Company Secretary", icon: "folder", text: "Incorporation, ROC filings and company law compliance." },
  { title: "Legal Expert", icon: "pillar", text: "Trademark matters, agreements and business documents." },
];

export const MOVING_WORDS = ["Register", "Protect", "Comply", "Grow"];
