// Copy from the team brief (Sections 1 to 3). Keep the wording consistent with
// Section 8: consultancy language only, never "legal services".

// Sector desks (Services page). `detail` and `tags` repeat the "Sector Licensing" group in
// services.js in a shorter form; `img` is a realistic photo (sources in public/images/CREDITS.txt).
export const SECTORS = [
  { name: "Food & restaurants", note: "FSSAI, health/trade licence, fire NOC",
    detail: "FSSAI registration and licence, health/trade licence, fire NOC and related approvals.",
    tags: ["FSSAI", "Trade licence", "Fire NOC"], img: "food",
    alt: "Plated dish being served at a restaurant table" },
  { name: "Hotels & hospitality", note: "Hotel licences and approvals",
    detail: "Licences and approvals for hotels, lodging and hospitality units.",
    tags: ["Hotels", "Lodging", "Approvals"], img: "hospitality",
    alt: "Resort pool and sun loungers at a hotel" },
  { name: "Pharma & healthcare", note: "Drug licences, healthcare approvals",
    detail: "Drug licence (retail/wholesale) and healthcare-establishment approvals.",
    tags: ["Drug licence", "Retail / wholesale", "Healthcare"], img: "pharma",
    alt: "Blister packs of tablets and capsules" },
  { name: "Cosmetics brands", note: "Manufacturing, import and packaging registrations",
    detail: "Cosmetic manufacturing and import registrations, packaging-law registration.",
    tags: ["Manufacturing", "Import", "Packaging"], img: "cosmetics",
    alt: "Makeup brushes, lipstick and compact on a beige surface" },
  { name: "Real estate", note: "RERA registration support",
    detail: "RERA registration support.",
    tags: ["RERA"], img: "real-estate",
    alt: "Modern apartment building against a blue sky" },
  { name: "Manufacturing", note: "Factory licence, pollution consents, BIS",
    detail: "Factory licence, pollution consents, BIS and other product approvals.",
    tags: ["Factory licence", "Pollution consent", "BIS"], img: "manufacturing",
    alt: "Engineer working at a factory workstation" },
  { name: "Import-export", note: "IEC, RCMC and related registrations",
    detail: "IEC, RCMC and related registrations.",
    tags: ["IEC", "RCMC"], img: "import-export",
    alt: "Container ship being loaded at a port" },
];
