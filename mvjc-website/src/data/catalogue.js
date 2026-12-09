// The service catalogue: eight categories, each with its services grouped under sub-headings.
// Source: the client's "MVJC Website Brief for Developer" (9 Dec 2026), sections 1, 2, 3.4 and 4.
// Each service appears in one category only; a link to a service that lives in another category
// is marked { link: "<slug>" } and is shown as a cross-link, never as a second page.
//
// Plain JavaScript with no imports: the server and the build read it too (shared/routes.js,
// shared/enquiry.js). Page content for each service (overview, documents, fees, timeline, FAQs)
// lives in src/data/service-content.js and is filled in by MVJC.

// URL-safe slug from a service name: "Shareholders' Agreement" -> "shareholders-agreement".
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/['’()]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Service entries: a plain name, or { name, title?, note? }.
//   title  the full name used on its own page, where the name alone is too short ("Renewal")
//   note   a short qualifier from the brief, shown under the name
//   slug   only where the generated one would be unclear
export const CATEGORIES = [
  {
    id: "business-incorporation",
    name: "Business Incorporation",
    title: "Business Incorporation & Entity Formation",
    icon: "building",
    priority: true,
    description: "Private Limited, LLP, OPC, partnership, Section 8 and more, from name approval to certificate.",
    handledBy: "MVJC team, with Company Secretaries / CAs for certification.",
    groups: [
      {
        title: "Companies",
        items: [
          "Private Limited Company",
          "One Person Company (OPC)",
          "Public Limited Company",
          "Section 8 Company",
          "Producer Company",
          { name: "Subsidiary & Holding Company", note: "Including an Indian subsidiary of a foreign company" },
        ],
      },
      { title: "Other entities", items: ["Limited Liability Partnership (LLP)", "Partnership Firm", "Sole Proprietorship"] },
      {
        title: "Supporting services",
        items: [
          "Business Name Search & Reservation",
          "Digital Signature Certificate (DSC)",
          "Director Identification Number (DIN)",
          "MOA & AOA Drafting",
          "LLP Agreement Drafting & Filing",
          "Partnership Deed Drafting",
        ],
      },
      {
        title: "Changes and closure",
        items: [
          { name: "Conversion of Business Structure", note: "For example, Proprietorship to Private Limited, or Private Limited to LLP" },
          "Company / LLP Closure (Strike-off)",
        ],
      },
    ],
    relatedNote: { text: "Trust, Society and NGO registration are listed under NGO, Trust & Society.", category: "ngo-trust-society" },
    related: ["licences-registrations", "corporate-compliance", "ngo-trust-society"],
    menu: [
      ["Private Limited", "private-limited-company"],
      ["LLP", "limited-liability-partnership-llp"],
      ["OPC", "one-person-company-opc"],
      ["Partnership", "partnership-firm"],
      ["Section 8", "section-8-company"],
    ],
  },
  {
    id: "legal-documentation",
    name: "Legal Consultancy & Documentation",
    title: "Legal Consultancy & Documentation",
    icon: "document",
    priority: true,
    description: "Agreements, contracts, legal notices and contract review, drafted and vetted by qualified professionals.",
    handledBy: "Independent advocates engaged by MVJC.",
    groups: [
      {
        title: "Business agreements",
        items: [
          "Business & Commercial Contracts",
          "Shareholders' Agreement",
          "Founders' Agreement",
          "Non-Disclosure Agreement (NDA)",
          "Memorandum of Understanding (MoU)",
          "Employment Agreement",
          "Vendor & Service Agreement",
          "Franchise & Distribution Agreement",
          "Business Transfer Agreement",
          "Lease & Rental Agreement",
        ],
      },
      {
        title: "Review and documentation",
        items: [
          "Contract Review & Vetting",
          "Corporate Legal Documentation",
          "Property Documentation",
          "Due Diligence",
          "Website Terms & Privacy Policy Drafting",
        ],
      },
      {
        title: "Notices and disputes",
        items: [
          "Legal Notices & Replies",
          "Dispute Resolution & Mediation Support",
          { name: "Litigation & Court Representation", note: "Through advocates" },
        ],
      },
      { title: "Advisory", items: ["Legal Opinions", "Regulatory & Statutory Advisory", "Civil & Commercial Legal Matters"] },
    ],
    relatedNote: { text: "Partnership Deed and LLP Agreement drafting are listed under Business Incorporation.", category: "business-incorporation" },
    related: ["business-incorporation", "intellectual-property", "corporate-compliance"],
    menu: [
      ["Contract Drafting", "business-commercial-contracts"],
      ["Shareholders' Agreement", "shareholders-agreement"],
      ["Legal Notices", "legal-notices-replies"],
      ["Contract Review", "contract-review-vetting"],
    ],
  },
  {
    id: "intellectual-property",
    name: "Intellectual Property",
    title: "Intellectual Property Rights (IPR)",
    icon: "badge",
    priority: true,
    description: "Trademark, copyright, patent and design registration to protect your brand and ideas.",
    handledBy: "MVJC team with registered trademark / patent agents and advocates.",
    groups: [
      {
        title: "Trademark",
        items: [
          "Trademark Search",
          "Trademark Registration",
          { name: "Objection Reply", title: "Trademark Objection Reply" },
          { name: "Opposition & Hearing Support", title: "Trademark Opposition & Hearing Support" },
          { name: "Renewal", title: "Trademark Renewal" },
          { name: "Assignment & Transfer", title: "Trademark Assignment & Transfer" },
        ],
      },
      {
        title: "Other IP",
        items: ["Copyright Registration", "Design Registration", "Patent Search", "Patent Filing", "Geographical Indication (GI) Registration"],
      },
      {
        title: "Ongoing",
        items: ["IP Portfolio Management", { name: "IP Documentation", note: "Licensing and assignment agreements" }],
      },
    ],
    related: ["legal-documentation", "business-incorporation", "business-consulting"],
    menu: [
      ["Trademark", "trademark-registration"],
      ["Copyright", "copyright-registration"],
      ["Patent", "patent-filing"],
      ["Design", "design-registration"],
    ],
  },
  {
    id: "licences-registrations",
    name: "Licences & Registrations",
    title: "Licences & Registrations",
    icon: "certificate",
    priority: true,
    description: "GST, MSME, FSSAI, drug licences, IEC and industry-specific approvals.",
    handledBy: "MVJC team.",
    groups: [
      {
        title: "Business & tax registrations",
        items: [
          "GST Registration",
          "GST Amendment",
          "GST Cancellation",
          "PAN & TAN Application",
          "MSME / Udyam Registration",
          "Import Export Code (IEC)",
          "Professional Tax Registration",
          "Shops & Establishments Registration",
          "Startup India (DPIIT) Recognition",
        ],
      },
      {
        title: "Food & pharmaceutical",
        items: [
          "FSSAI Basic Registration",
          "FSSAI State Licence",
          "FSSAI Central Licence",
          "Retail Drug Licence",
          "Wholesale Drug Licence",
          "Drug Manufacturing Licence",
        ],
      },
      { title: "Labour registrations", items: ["EPFO Registration", "ESIC Registration", "Labour Law Registrations"] },
      {
        title: "Industry & local approvals",
        items: ["Trade Licence", "Factory Licence", "Pollution Control Board Consent", "Fire NOC", "Other Industry-Specific Licences"],
      },
    ],
    related: ["business-incorporation", "gst-tax-accounting", "corporate-compliance"],
    menu: [
      ["GST Registration", "gst-registration"],
      ["FSSAI", "fssai-basic-registration"],
      ["Drug Licence", "retail-drug-licence"],
      ["MSME/Udyam", "msme-udyam-registration"],
      ["IEC", "import-export-code-iec"],
    ],
  },
  {
    id: "corporate-compliance",
    name: "Corporate Compliance",
    title: "Corporate & Statutory Compliance",
    icon: "calendar",
    priority: true,
    description: "Annual ROC filings, board documentation and event-based changes, tracked and on time.",
    handledBy: "Company Secretaries / CAs engaged by MVJC.",
    groups: [
      {
        title: "Annual compliance",
        items: [
          "Annual ROC Filing for Companies",
          "LLP Annual Compliance",
          "Financial Statements & Annual Return Filing",
          "Director KYC",
          "Statutory Registers & Records",
        ],
      },
      {
        title: "Event-based changes",
        items: [
          "Director Appointment & Resignation",
          "Share Transfer",
          "Increase in Authorised Capital",
          "Change of Registered Office",
          "Company Name Change",
          "MOA & AOA Amendment",
          "LLP Agreement Amendment",
        ],
      },
      { title: "Board & governance", items: ["Board Resolutions", "Shareholder Resolutions", "Corporate Governance Documentation"] },
      { title: "Tracking", items: ["Compliance Calendar Management", "Filing & Renewal Reminders"] },
    ],
    related: ["business-incorporation", "gst-tax-accounting", "legal-documentation"],
    menu: [
      ["Annual ROC", "annual-roc-filing-for-companies"],
      ["LLP Compliance", "llp-annual-compliance"],
      ["Director KYC", "director-kyc"],
      ["Event-based Filings", "#event-based-changes"],
    ],
  },
  {
    id: "gst-tax-accounting",
    name: "GST, Tax & Accounting",
    title: "GST, Taxation & Accounting",
    icon: "receipt",
    priority: false,
    description: "GST and income tax returns, TDS and bookkeeping.",
    handledBy: "Chartered Accountants engaged by MVJC.",
    groups: [
      { title: "GST", items: ["GST Return Filing", "GST Annual Return", "GST Reconciliation", "GST Notice Reply", "GST Refund"] },
      { title: "Income tax", items: ["Income Tax Return Filing", "TDS Return Filing", "Tax Planning"] },
      { title: "Accounting", items: ["Bookkeeping", "Financial Statements Preparation", "Audit Coordination"] },
    ],
    related: ["licences-registrations", "corporate-compliance", "business-consulting"],
    menu: [
      ["GST Returns", "gst-return-filing"],
      ["Income Tax", "income-tax-return-filing"],
      ["TDS", "tds-return-filing"],
      ["Bookkeeping", "bookkeeping"],
    ],
  },
  {
    id: "ngo-trust-society",
    name: "NGO, Trust & Society",
    title: "NGO, Trust & Society",
    icon: "heart",
    priority: false,
    description: "Registration, 12A, 80G, CSR-1 and annual compliance for non-profits.",
    handledBy: "MVJC team with advocates and CAs.",
    groups: [
      { title: "Registration", items: ["Trust Registration", "Society Registration", { link: "section-8-company" }] },
      {
        title: "Tax and funding registrations",
        items: ["12A Registration", "80G Registration", "NGO Darpan Registration", "CSR-1 Registration", "FCRA Registration & Renewal"],
      },
      {
        title: "Documentation and compliance",
        items: [
          "Trust Deed & Society Bye-laws Drafting",
          "Governing Body & Trustee Documentation",
          "NGO Annual Compliance",
          "Project Proposals & Documentation",
        ],
      },
    ],
    related: ["business-incorporation", "gst-tax-accounting", "legal-documentation"],
    menu: [
      ["Trust", "trust-registration"],
      ["Society", "society-registration"],
      ["12A & 80G", "#tax-and-funding-registrations"],
      ["CSR-1", "csr-1-registration"],
      ["FCRA", "fcra-registration-renewal"],
    ],
  },
  {
    id: "business-consulting",
    name: "Business Consulting",
    title: "Business Consulting & Advisory",
    icon: "chart",
    priority: false,
    description: "Business plans, project reports and growth advisory.",
    handledBy: "MVJC team.",
    groups: [
      {
        title: "Starting up",
        items: [
          "Startup Consultancy",
          "Business Plan",
          "Business Model Development",
          "Market Research",
          "Feasibility Study",
          "Detailed Project Report (DPR)",
        ],
      },
      {
        title: "Growing",
        items: [
          "Business Strategy & Planning",
          "Expansion Advisory",
          "Operational Consulting",
          "Business Restructuring",
          "Business Development Advisory",
        ],
      },
      { title: "Institutional", items: ["Government & Institutional Project Consultancy", "Project Development"] },
    ],
    related: ["business-incorporation", "licences-registrations", "gst-tax-accounting"],
    menu: [
      ["Startup Consultancy", "startup-consultancy"],
      ["Business Plan", "business-plan"],
      ["DPR", "detailed-project-report-dpr"],
      ["Feasibility Study", "feasibility-study"],
    ],
  },
];

// Every service as one flat list, in catalogue order:
// { slug, name, title, note, category, group, groupId, path }
export const SERVICES = CATEGORIES.flatMap((category) =>
  category.groups.flatMap((group) =>
    group.items
      .filter((item) => !(typeof item === "object" && item.link))
      .map((item) => {
        const entry = typeof item === "string" ? { name: item } : item;
        const slug = entry.slug || slugify(entry.title || entry.name);
        return {
          slug,
          name: entry.name,
          title: entry.title || entry.name,
          note: entry.note || null,
          category: category.id,
          group: group.title,
          groupId: slugify(group.title),
          path: `/services/${category.id}/${slug}`,
        };
      })
  )
);

const BY_SLUG = new Map(SERVICES.map((s) => [s.slug, s]));
const BY_CATEGORY = new Map(CATEGORIES.map((c) => [c.id, c]));

export const serviceBySlug = (slug) => BY_SLUG.get(slug) || null;
export const categoryById = (id) => BY_CATEGORY.get(id) || null;
export const categoryPath = (id) => `/services/${id}`;
export const servicesIn = (categoryId) => SERVICES.filter((s) => s.category === categoryId);

// The five priority categories, then the three supporting ones (brief, section 1).
export const PRIORITY_CATEGORIES = CATEGORIES.filter((c) => c.priority);
export const SUPPORTING_CATEGORIES = CATEGORIES.filter((c) => !c.priority);

// Footer "Popular services" (brief, section 2). A label and the page it opens.
export const POPULAR_SERVICES = [
  ["Private Limited Registration", "/services/business-incorporation/private-limited-company"],
  ["Trademark Registration", "/services/intellectual-property/trademark-registration"],
  ["GST Registration", "/services/licences-registrations/gst-registration"],
  ["FSSAI Licence", "/services/licences-registrations#food-pharmaceutical"],
  ["Annual ROC Compliance", "/services/corporate-compliance/annual-roc-filing-for-companies"],
];

// Mega menu layout (brief, section 2): four columns, two categories in each.
export const MENU_COLUMNS = [
  ["business-incorporation", "legal-documentation"],
  ["intellectual-property", "licences-registrations"],
  ["corporate-compliance", "ngo-trust-society"],
  ["gst-tax-accounting", "business-consulting"],
];

// Resolves a menu entry's target: a service slug, or "#group" on the category page.
export const menuHref = (categoryId, target) =>
  target.startsWith("#") ? `${categoryPath(categoryId)}${target}` : serviceBySlug(target)?.path || categoryPath(categoryId);

// Options for the "Service needed" dropdown: the eight categories (brief, section 6, Contact).
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
