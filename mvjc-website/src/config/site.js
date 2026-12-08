// The one place for contact details, WhatsApp messages, popup timing, services and testimonials.
// Components never hardcode a phone number or a service list; they read from here.
// This file is plain JavaScript with no imports, so the API server can read it too
// (shared/enquiry.js builds the "What you need" options from SERVICES).

export const SITE = {
  brandName: "MVJC Legal Consultancy", // the name in the logo
  legalName: "MVJC Consultancy & Legals Pvt Ltd", // footer, disclaimer and legal text
  shortName: "MVJC",
  tagline: "From Business Formation to Business Growth",
  description:
    "MVJC Legal Consultancy helps entrepreneurs and companies with company and LLP registration, GST, trademark, FSSAI licences and yearly compliance, with one accountable team.",
  meaning: "Mastery · Vision · Journey · Clarity",
  meaningLine: "We handle your legal journey with proper vision and complete clarity.",

  phone: "+91 96991 84767",
  phoneHref: "+919699184767", // used as tel:+919699184767
  whatsappNumber: "919699184767", // digits only, with country code

  email: null, // TODO: client to provide
  address: null, // TODO: client to provide
  hours: null, // TODO: client to provide
  url: null, // TODO: client to provide the live web address, e.g. "https://www.example.com" (canonical links, sitemap, Open Graph)
};

export const DISCLAIMER =
  "MVJC Consultancy & Legals Pvt Ltd is a business consultancy. It is not a law firm and does not provide legal advice or legal representation. Registrations and licences are granted by the respective government authorities, at their sole discretion; we do not guarantee approval or timelines. Where a service requires a qualified professional, such as an advocate, Chartered Accountant or Company Secretary, that work is performed by an independent professional engaged by the client. Information on this website is general and not professional advice.";

// Prefilled WhatsApp messages. {service}, {answers} and {services} are filled in by the site.
export const WHATSAPP_MESSAGES = {
  general: "Hi MVJC, I want help with business registration.",
  service: "Hi MVJC, I want help with {service}.",
  healthCheck: "Hi MVJC, I took the business health check on your website.\n{answers}\nI may need: {services}. Please guide me.",
};

// Agent popup: opens this long after the loading screen finishes, and again this long after it is closed.
export const POPUP_INTERVAL_MS = 15000;
export const POPUP = {
  intervalMs: POPUP_INTERVAL_MS,
  typingMs: 800, // "typing…" indicator before the message
  message: "Namaste! 👋 Need help registering or protecting your business? Share your number and our expert will call you back.",
  storageKey: "mvjc:popup-submitted", // localStorage: set after a successful submission, the popup then stops for good
};

// Loading screen: shown each time the site is opened or refreshed (not when moving between its pages).
export const LOADING = { totalMs: 2300 }; // logo 0.8s, stamp 1s, then the screen lifts

// Every service the client offers. `icon` is a doodle name (src/components/ui/Doodle.jsx).
// `highlighted` groups get a "Most requested" tag. `whatsapp` is that service's own message.
export const SERVICES = [
  {
    id: "setup",
    title: "Business Setup & Registrations",
    icon: "certificate",
    line: "Start with the right structure, registered correctly from day one.",
    description:
      "We help you choose a structure, prepare the documents and file the application, then hand over every certificate with its conditions explained.",
    items: [
      "Private Limited Company",
      "One Person Company (OPC)",
      "LLP Registration",
      "Partnership Firm",
      "Sole Proprietorship",
      "Section 8 Company",
      "MSME / Udyam Registration",
      "Startup India Recognition",
      "Import Export Code (IEC)",
    ],
    whatsapp: "Hi MVJC, I want help with registering my business.",
  },
  {
    id: "gst",
    title: "GST Services",
    icon: "invoice",
    highlighted: true,
    line: "Get registered, file on time and keep your GST record clean.",
    description:
      "From your first GST number to regular returns, changes and closure. We track the due dates so a filing is never missed by oversight.",
    items: ["GST Registration", "GST Return Filing", "GST Amendment", "GST Cancellation", "LUT Filing"],
    whatsapp: "Hi MVJC, I want help with GST registration or GST return filing.",
  },
  {
    id: "trademark",
    title: "Trademark & Brand Protection",
    icon: "search",
    highlighted: true,
    line: "Check, file and protect the name your customers know you by.",
    description:
      "We search the register before you invest in a name, file the application in the right class and handle replies, oppositions and renewals.",
    items: ["Trademark Search", "Trademark Registration", "Objection Reply", "Opposition", "Renewal"],
    markTypes: [
      { name: "Word Mark", text: "Protects the name itself, in any style or lettering." },
      { name: "Logo / Device Mark", text: "Protects a logo, symbol or drawing as it appears." },
      { name: "Combined Mark", text: "Protects the name and the logo together, as one mark." },
      { name: "Sound / Shape marks", text: "Protects a distinctive sound, or the shape of goods or packaging." },
    ],
    symbols: [
      { symbol: "™", text: "You have applied for the mark, or you claim it as yours. It can be used before registration." },
      { symbol: "®", text: "The mark is registered. It may be used only after the registration is granted." },
    ],
    whatsapp: "Hi MVJC, I want help with trademark search and registration for my brand.",
  },
  {
    id: "licensing",
    title: "Sector Licensing",
    icon: "chef",
    line: "FSSAI and sector licences, handled by desks that know your industry.",
    description:
      "Food businesses need an FSSAI registration or licence before they start. We confirm which one applies to you and manage the application, renewal and changes. Our sector desks cover other regulated industries too.",
    items: ["FSSAI Basic Registration", "FSSAI State Licence", "FSSAI Central Licence", "FSSAI Renewal & Modification"],
    desks: [
      "Food & restaurants",
      "Hotels & hospitality",
      "Pharma & healthcare",
      "Cosmetics",
      "Real estate",
      "Manufacturing",
      "Import-export",
    ],
    whatsapp: "Hi MVJC, I want help with an FSSAI registration or a sector licence.",
  },
  {
    id: "compliance",
    title: "Compliance Management",
    icon: "calendar",
    line: "Stay compliant without tracking every deadline yourself.",
    description:
      "Yearly filings, KYC and changes for companies and LLPs, with a compliance calendar that reminds you 30, 15 and 7 days before each due date.",
    items: [
      "ROC Annual Filing (Pvt Ltd / OPC)",
      "LLP Annual Filing",
      "DIR-3 KYC",
      "Director / Partner changes",
      "Registered office change",
      "Compliance calendar with 30·15·7-day reminders",
    ],
    whatsapp: "Hi MVJC, I want help with yearly compliance filings for my company or LLP.",
  },
  {
    id: "advisory",
    title: "Business Advisory & Legal Consultancy",
    icon: "growth",
    line: "Clear guidance before you commit time and money.",
    description:
      "A plain conversation about what your business needs, in what order, and what it will take. You get a roadmap you can follow.",
    items: ["Choosing the right business structure", "Registration roadmap", "Licensing guidance"],
    whatsapp: "Hi MVJC, I want guidance on the right structure and registrations for my business.",
  },
  {
    id: "documentation",
    title: "Business Documentation Support",
    icon: "pen",
    line: "The documents your business runs on, prepared and organised.",
    description:
      "Support with the core documents a business needs at formation and as it grows, kept consistent with your registrations.",
    items: ["MoA / AoA", "Partnership & LLP agreements", "NDAs", "Service agreements", "Board resolutions"],
    whatsapp: "Hi MVJC, I want help with business documents and agreements.",
  },
];

// The five most requested services, shown first on the home page.
// `serviceId` is the group it belongs to (used to prefill the enquiry form); `photo` is the
// card's photograph (src/data/photos.js).
export const FEATURED_SERVICES = [
  { id: "fssai", photo: "food", name: "FSSAI Licence", icon: "chef", serviceId: "licensing", text: "For anyone who makes, stores, sells or serves food.", whatsapp: "Hi MVJC, I want help with an FSSAI registration or licence." },
  { id: "gst", photo: "calculator", name: "GST Registration", icon: "invoice", serviceId: "gst", text: "Registration, returns, amendments and LUT filing.", whatsapp: "Hi MVJC, I want help with GST registration." },
  { id: "trademark", photo: "seal", name: "Trademark", icon: "search", serviceId: "trademark", text: "Search, registration and protection for your brand name.", whatsapp: "Hi MVJC, I want help with trademark registration." },
  { id: "company", photo: "building", name: "Company Incorporation", icon: "certificate", serviceId: "setup", text: "Private Limited, OPC and Section 8 companies.", whatsapp: "Hi MVJC, I want help with company incorporation." },
  { id: "llp", photo: "book", name: "LLP Registration", icon: "handshake", serviceId: "setup", text: "A partnership with limited liability, set up correctly.", whatsapp: "Hi MVJC, I want help with LLP registration." },
];

export const PACKAGES = [
  { name: "Startup Launch Pack", text: "Everything a new startup needs to get registered and running." },
  { name: "Sector Licence Pack", text: "All licences for your sector and location, for example Restaurant Ready, Pharma Retail Ready or Cosmetic Brand Ready." },
  { name: "Compliance Care: Basic", text: "Year-round compliance tracking, reminders and renewals." },
  { name: "Compliance Care: Growth", text: "Basic plus quarterly reviews, labour registrations and DPDP readiness." },
  { name: "Compliance Care: Corporate", text: "Growth plus multi-location licence management and a dedicated Relationship Manager." },
];

// Real facts only. Do not add client counts, ratings or years until the client confirms them.
export const STATS = [
  { value: 5, label: "Step process", detail: "From first call to after-service" },
  { value: 7, label: "Sector desks", detail: "Specialist teams for regulated sectors" },
  { value: 1, label: "Relationship Manager", detail: "One point of contact for every client" },
  { value: "30·15·7", label: "Day reminders", detail: "Before each compliance due date" },
];

// Real client testimonials only: { quote, name, role }. The section is hidden while this is empty.
export const TESTIMONIALS = [];

// Helpers used by links and forms.
export const serviceById = (id) => SERVICES.find((s) => s.id === id);
export const SERVICE_TITLES = SERVICES.map((s) => s.title);
