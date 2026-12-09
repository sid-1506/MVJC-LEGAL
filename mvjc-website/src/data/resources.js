// Resources (brief, section 6): articles, checklists and the central FAQ list.
// Plain JavaScript with no imports (the server and the build read it too).

// Articles. Each gets its own page at /resources/<slug> with Article structured data.
// None are published yet; the brief suggests 10 to 15 at launch, written or approved by the firm.
// Shape: { slug, title, summary, category: "<catalogue category id>", date: "YYYY-MM-DD",
//          image: { src, alt } | null, body: [paragraphs], related: [service slugs] }
export const ARTICLES = []; // TODO: client to supply the articles

// Topics the brief suggests for launch (shown nowhere until written).
export const SUGGESTED_TOPICS = [
  "Private Limited vs LLP: Which Should You Choose?",
  "FSSAI Basic vs State vs Central Licence",
  "Annual Compliance Checklist for Private Limited Companies",
  "How to Register a Trademark in India",
  "12A and 80G Registration Explained",
];

// Document checklists (PDF downloads, asked for name, phone and email first).
// Shape: { service: "<catalogue slug>", file: "/checklists/<name>.pdf" }
export const CHECKLISTS = []; // TODO: client to supply checklists for the 10 most-requested services

export const articlePath = (slug) => `/resources/${slug}`;
export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug) || null;
// Newest first.
export const latestArticles = (n = 3) => [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, n);
