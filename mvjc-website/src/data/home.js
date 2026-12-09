// Home page copy, in the brief's section order (brief, section 3). Text marked "brief" is the
// client's final copy. Real facts only: no invented counts, ratings or penalty amounts.

// 3.1 Hero (brief)
export const HERO = {
  label: "Legal · Registration · Licensing · Compliance",
  headline: "Your Business Journey Begins with Clarity.",
  // The two parts of the headline: ink, then the softer second tone (as in the reference layout).
  headlineParts: ["Your Business Journey", "Begins with Clarity."],
  text: "From company incorporation and trademark protection to licences, legal documentation and ongoing compliance, MVJC supports your business at every stage.",
  primary: "Book a Consultation",
  secondary: "Explore Our Services",
  trust: "Supported by a network of advocates, Chartered Accountants and Company Secretaries.",
  formTitle: "Quick enquiry",
  formText: "Tell us what you need. Our team will call you back.",
};

// "About" block under the hero (reference layout). The statement is the brand description (brief, section 1).
export const INTRO = {
  label: "About MVJC",
  // Points that the brief's own copy supports (sections 3.6 and 9).
  card: {
    text: "One team coordinates everything, from incorporation to annual filings. Legal, tax and secretarial work is handled by qualified advocates, CAs and CSs.",
    points: [
      { icon: "user", text: "One point of contact" },
      { icon: "receipt", text: "Written quote first" },
      { icon: "message", text: "Status updates" },
    ],
  },
  photoTitle: "From Incorporation to Compliance",
  stackText: "Incorporation, trademarks, licences and compliance, under one roof.",
};

// "What We Do" carousel (second reference layout). The cards come from src/data/catalogue.js.
export const WHAT_WE_DO = { title: "What We Do", about: "About Us" };

// 3.3 Journeys (brief). The cards come from src/data/journeys.js.
export const JOURNEYS_HEAD = {
  label: "What do you need today?",
  title: "Tell Us Where You Are. We'll Handle the Paperwork.",
};

// 3.4 Core expertise (brief). The cards come from src/data/catalogue.js.
export const EXPERTISE_HEAD = {
  label: "Our core expertise",
  title: "Complete Business Legal & Compliance Solutions Under One Roof.",
  intro:
    "We help entrepreneurs, startups, MSMEs and established organisations with business formation, statutory registrations, intellectual property protection, legal documentation, licensing and corporate compliance.",
};

// 3.5 Our approach (brief)
export const APPROACH = {
  label: "Our approach",
  title: "From Starting Your Business to Managing Its Legal Responsibilities.",
  steps: [
    { icon: "search", title: "Understand", text: "We understand your business and what it needs." },
    { icon: "map", title: "Plan", text: "We identify the registrations, licences and documents that apply." },
    { icon: "pen", title: "Execute", text: "We prepare and coordinate the applications, filings and documents." },
    { icon: "refresh", title: "Maintain", text: "We track renewals and ongoing compliance." },
    { icon: "trend", title: "Grow", text: "We support expansion with consulting and strategic guidance." },
  ],
};

// 3.6 Why choose MVJC (brief). The brief asks to keep a point only if the firm delivers it;
// each of these matches what the client described for the earlier site (one Relationship
// Manager, CA / CS / legal support, written proposal, timelines, status updates, 30·15·7 reminders).
export const WHY = {
  label: "Why choose MVJC",
  title: "Why Businesses Choose MVJC",
  text: "Every engagement starts with a written quote, and you know the status of your work until it is complete.",
  points: [
    { icon: "user", title: "One point of contact", text: "One team coordinates everything, from incorporation to annual filings." },
    { icon: "users", title: "Qualified professional network", text: "Legal, tax and secretarial work is handled by qualified advocates, CAs and CSs." },
    { icon: "receipt", title: "Clear fees, no surprises", text: "You get a written quote before work starts." },
    { icon: "clock", title: "Defined timelines", text: "Every service comes with a stated process and expected timeline." },
    { icon: "message", title: "Status updates", text: "Regular updates by WhatsApp and email until the work is complete." },
    { icon: "bell", title: "Ongoing compliance support", text: "Reminders before every due date and renewal." },
  ],
  photoText: "Talk to the team that handles it end to end.",
};

// 3.7 Who we serve (brief). The chips come from src/data/audiences.js.
export const WHO_HEAD = { label: "Who we serve", title: "Built for Businesses at Every Stage" };

// 3.8 Testimonials (brief). Entries live in src/config/site.js (TESTIMONIALS); hidden while empty.
export const TESTIMONIALS_HEAD = { label: "Testimonials", title: "What Our Clients Say" };

// 3.9 Free tools and guides (brief). A card is shown only once its target exists:
// set `href` (quiz, calendar page) or `checklist` (PDF) when it is ready.
export const TOOLS = {
  label: "Free tools and guides",
  title: "Not Sure Where to Start?",
  cards: [
    { icon: "help", title: "Which business structure is right for me?", href: null }, // TODO: link the quiz (brief, section 7, phase 2)
    { icon: "download", title: "Download: documents checklist for company registration", checklist: null }, // TODO: PDF from the client
    { icon: "calendar", title: "Compliance due-date calendar", href: null }, // TODO: link the calendar page (brief, section 7, phase 2)
  ],
};

// 3.10 Latest from our resources (brief): the three newest articles (src/data/resources.js). Hidden while there are none.
export const LATEST_HEAD = { label: "Resources", title: "Latest from Our Resources" };

// 3.11 Final call to action (brief)
export const FINAL_CTA = {
  label: "Get started",
  title: "Have a Business Requirement? Let Us Help You Navigate It with Clarity.",
  text: "Whether you are starting a new business, applying for a licence, protecting your brand or managing compliance, talk to our team.",
  primary: "Get Started with MVJC",
  whatsapp: "Chat on WhatsApp",
};

// Business health check (kept from the earlier site, shown in the "Not Sure Where to Start?" section).
// `gapWhen` is the answer that means help may be needed; `service` is the catalogue slug it points to.
// `askIf` shows a question only after a given answer to an earlier one.
export const HEALTH_CHECK = [
  { id: "registered", question: "Is your business registered?", gapWhen: "no", service: "private-limited-company", label: "Business registered" },
  { id: "gst", question: "Do you have GST registration?", gapWhen: "no", service: "gst-registration", label: "GST registration" },
  { id: "trademark", question: "Is your brand name trademarked?", gapWhen: "no", service: "trademark-registration", label: "Brand name trademarked" },
  { id: "food", question: "Do you sell or serve food?", label: "Sells or serves food" },
  { id: "fssai", question: "Do you have an FSSAI registration or licence?", askIf: { id: "food", answer: "yes" }, gapWhen: "no", service: "fssai-basic-registration", label: "FSSAI registration" },
  { id: "compliance", question: "Are your yearly compliance filings done?", gapWhen: "no", service: "annual-roc-filing-for-companies", label: "Yearly filings done" },
];

export const RISK_LEVELS = [
  { max: 0, key: "low", label: "Low", fill: 0.18, text: "You look well covered. A yearly review keeps it that way." },
  { max: 2, key: "medium", label: "Medium", fill: 0.58, text: "A few gaps to close. They are simple to fix when handled early." },
  { max: 99, key: "high", label: "High", fill: 1, text: "Several gaps to close. It is worth speaking to us soon." },
];

// Rotating question above the health check, each with a general, factual consequence.
export const WARNING_QUESTIONS = [
  { question: "Is your business registered?", chip: "Without registration, a business has no legal identity separate from its owner" },
  { question: "Is your brand name protected by a trademark?", chip: "Unregistered brand names can be claimed by someone else" },
  { question: "Are your GST returns filed on time?", chip: "Late GST filing attracts late fees and interest" },
  { question: "Does your food business have an FSSAI licence?", chip: "Running a food business without FSSAI registration is an offence" },
  { question: "Is your company's ROC annual filing done?", chip: "Missed ROC filings can lead to penalties and director disqualification" },
  { question: "Is your LLP compliant this year?", chip: "Late LLP annual filings attract additional fees" },
];
