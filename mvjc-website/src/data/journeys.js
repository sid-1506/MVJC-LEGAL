// The four journeys (brief, sections 3.3 and 5): a card on the home page, a link in the mega
// menu and a page each. `steps` is the path in order; each step links to its service page
// (`services`: catalogue slugs) or, where it has no page of its own, to `href` or nowhere.
// Plain JavaScript with no imports (the server and the build read it too).

export const JOURNEYS = [
  {
    id: "start-a-business",
    name: "Start a Business",
    icon: "flag",
    line: "Choose the right structure and get registered.",
    bundles: "Entity choice, incorporation, DSC, DIN, PAN, TAN, GST, bank account documents",
    steps: [
      { label: "Choose structure", href: "/services/business-incorporation" },
      { label: "Name approval", services: ["business-name-search-reservation"] },
      { label: "DSC & DIN", services: ["digital-signature-certificate-dsc", "director-identification-number-din"] },
      { label: "Incorporation", services: ["private-limited-company", "limited-liability-partnership-llp", "one-person-company-opc"] },
      { label: "PAN / TAN", services: ["pan-tan-application"] },
      { label: "GST", services: ["gst-registration"] },
      { label: "Bank account documents" },
    ],
    // brief, section 5: optional package box. The price stays hidden until the firm sets it.
    package: { name: "Startup Package", text: "Private Limited + GST + Trademark", priceFrom: null }, // TODO: "₹…" when confirmed
  },
  {
    id: "protect-your-brand",
    name: "Protect Your Brand",
    icon: "shield",
    line: "Secure your name, logo and creative work.",
    bundles: "Trademark search, filing, objection reply, copyright",
    steps: [
      { label: "Trademark search", services: ["trademark-search"] },
      { label: "Filing", services: ["trademark-registration"] },
      { label: "Objection reply", services: ["trademark-objection-reply"] },
      { label: "Copyright", services: ["copyright-registration"] },
    ],
    package: null,
  },
  {
    id: "get-licensed",
    name: "Get Licensed",
    icon: "certificate",
    line: "Get the licences your industry requires.",
    bundles: "FSSAI, drug licence, trade licence, IEC, Shops & Establishments",
    steps: [
      { label: "FSSAI", services: ["fssai-basic-registration", "fssai-state-licence", "fssai-central-licence"] },
      { label: "Drug licence", services: ["retail-drug-licence", "wholesale-drug-licence", "drug-manufacturing-licence"] },
      { label: "Trade licence", services: ["trade-licence"] },
      { label: "IEC", services: ["import-export-code-iec"] },
      { label: "Shops & Establishments", services: ["shops-establishments-registration"] },
    ],
    // From the client's earlier service list.
    package: { name: "Sector Licence Pack", text: "All licences for your sector and location, for example Restaurant Ready, Pharma Retail Ready or Cosmetic Brand Ready.", priceFrom: null },
  },
  {
    id: "stay-compliant",
    name: "Stay Compliant",
    icon: "calendar",
    line: "Never miss a filing or renewal.",
    bundles: "Annual ROC, GST returns, director KYC, compliance calendar",
    steps: [
      { label: "Annual ROC", services: ["annual-roc-filing-for-companies", "llp-annual-compliance"] },
      { label: "GST returns", services: ["gst-return-filing"] },
      { label: "Director KYC", services: ["director-kyc"] },
      { label: "Compliance calendar", services: ["compliance-calendar-management"] },
    ],
    // From the client's earlier service list.
    package: {
      name: "Compliance Care",
      text: "Basic: year-round compliance tracking, reminders and renewals. Growth: Basic plus quarterly reviews, labour registrations and DPDP readiness. Corporate: Growth plus multi-location licence management and a dedicated Relationship Manager.",
      priceFrom: null,
    },
  },
];

export const journeyPath = (id) => `/${id}`;
export const journeyById = (id) => JOURNEYS.find((j) => j.id === id) || null;
