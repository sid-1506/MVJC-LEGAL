// Who We Serve (brief, sections 3.7 and 6): one entry per client type, in the brief's order.
// `services` are catalogue slugs (4 to 6). The pharmaceutical list is the brief's own example;
// the short descriptions and the other lists were drafted from the catalogue and need the
// client's confirmation (see README, "Still to confirm").

export const AUDIENCES = [
  {
    id: "entrepreneurs-individuals",
    name: "Entrepreneurs & Individuals",
    icon: "user",
    text: "Starting out alone or with a partner: choosing a structure, registering it and putting the first tax registrations in place.",
    services: ["sole-proprietorship", "one-person-company-opc", "partnership-firm", "gst-registration", "msme-udyam-registration", "trademark-registration"],
  },
  {
    id: "startups-founders",
    name: "Startups & Founders",
    icon: "flag",
    text: "Founders building to grow and raise funds: incorporation, founders' and shareholders' agreements, Startup India recognition and brand protection.",
    services: ["private-limited-company", "founders-agreement", "shareholders-agreement", "startup-india-dpiit-recognition", "trademark-registration", "business-plan"],
  },
  {
    id: "private-limited-companies",
    name: "Private Limited Companies",
    icon: "building",
    text: "Companies that file with the ROC every year and record every change: annual filings, director KYC, board documents and GST returns.",
    services: ["annual-roc-filing-for-companies", "director-kyc", "director-appointment-resignation", "increase-in-authorised-capital", "board-resolutions", "gst-return-filing"],
  },
  {
    id: "llps-partnership-firms",
    name: "LLPs & Partnership Firms",
    icon: "users",
    text: "LLPs and firms: agreements and deeds, annual filings, changes in partners and conversion to another structure.",
    services: ["llp-annual-compliance", "llp-agreement-drafting-filing", "partnership-deed-drafting", "llp-agreement-amendment", "conversion-of-business-structure", "income-tax-return-filing"],
  },
  {
    id: "msmes",
    name: "MSMEs",
    icon: "store",
    text: "Small and medium businesses: Udyam registration, GST, labour registrations and the books behind them.",
    services: ["msme-udyam-registration", "gst-registration", "gst-return-filing", "epfo-registration", "esic-registration", "bookkeeping"],
  },
  {
    id: "retail-trading",
    name: "Retail & Trading",
    icon: "bag",
    text: "Shops and traders: GST, local registrations, import-export code and brand protection.",
    services: ["gst-registration", "shops-establishments-registration", "trade-licence", "professional-tax-registration", "import-export-code-iec", "trademark-registration"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    text: "Factories and producers: industry approvals, pollution consent, fire safety and labour registrations.",
    services: ["factory-licence", "pollution-control-board-consent", "fire-noc", "epfo-registration", "esic-registration", "gst-registration"],
  },
  {
    id: "pharmaceutical-healthcare",
    name: "Pharmaceutical & Healthcare",
    icon: "pill",
    text: "Pharmacies, distributors and makers of medicines: drug licences and the registrations around them.",
    // brief, section 6: "Drug Licence, Wholesale Drug Licence, GST Registration, Trademark Registration, Shops & Establishments"
    services: ["retail-drug-licence", "wholesale-drug-licence", "gst-registration", "trademark-registration", "shops-establishments-registration"],
  },
  {
    id: "food-businesses",
    name: "Food Businesses",
    icon: "utensils",
    text: "Restaurants, cloud kitchens, caterers and food sellers: the FSSAI registration or licence that applies, and the registrations a food business runs on.",
    services: ["fssai-basic-registration", "fssai-state-licence", "fssai-central-licence", "gst-registration", "trade-licence", "trademark-registration"],
  },
  {
    id: "ngos-trusts-societies",
    name: "NGOs, Trusts & Societies",
    icon: "heart",
    text: "Non-profits: registration, tax exemptions, CSR and foreign contribution registrations, and yearly compliance.",
    services: ["trust-registration", "society-registration", "12a-registration", "80g-registration", "csr-1-registration", "fcra-registration-renewal"],
  },
  {
    id: "corporate-institutional",
    name: "Corporate & Institutional",
    icon: "briefcase",
    text: "Larger companies and institutions: contracts, governance documents, due diligence, regulatory advice and project consultancy.",
    services: ["contract-review-vetting", "corporate-governance-documentation", "due-diligence", "regulatory-statutory-advisory", "government-institutional-project-consultancy", "compliance-calendar-management"],
  },
];
