// About page copy (brief, section 6). The founder's message, mission, vision, team, figures and
// office photos come from the client and live in src/config/site.js (ABOUT); each block is hidden
// until it is filled in.

// The meaning of the name, one short paragraph per word. Mastery, Vision and Clarity use the
// lines the client approved for the earlier site; the Justice line is new and needs the client's
// confirmation (see README, "Still to confirm").
export const MEANING = [
  { letter: "M", word: "Mastery", text: "Expert handling of every registration and filing." },
  { letter: "V", word: "Vision", text: "Planning your business structure for long-term growth." },
  { letter: "J", word: "Justice", text: "Fair, transparent dealing, and work done the way the rules require." },
  { letter: "C", word: "Clarity", text: "Simple steps, clear timelines, no confusion." },
];

// Who MVJC is: the client's own description from the earlier site.
export const STORY = [
  {
    title: "Why we exist",
    text: "Starting a business in India means dealing with many departments, forms and deadlines. Most founders learn the rules one notice at a time. MVJC brings it under one roof: one team that tells you everything your business needs at the start, and then gets it done.",
  },
  {
    title: "How we work",
    text: "Every engagement starts with a requirement map and a written proposal. Government fees are shown separately. After delivery we set up a compliance calendar with reminders 30, 15 and 7 days before each due date, so nothing is missed by oversight.",
  },
];

// Our professional network (brief, sections 4 and 9): who handles which work.
export const NETWORK = {
  title: "Our professional network",
  intro:
    "MVJC coordinates every engagement. Work that the law reserves for a qualified professional is done by one: legal work through independent advocates engaged by MVJC, tax and audit work through Chartered Accountants, and ROC certification through Company Secretaries.",
  roles: [
    {
      icon: "document",
      title: "Independent advocates",
      text: "Agreements, contract review, legal notices, opinions, dispute support and court representation.",
      categories: ["legal-documentation"],
    },
    {
      icon: "receipt",
      title: "Chartered Accountants",
      text: "GST and income tax returns, TDS, bookkeeping, financial statements and audit coordination.",
      categories: ["gst-tax-accounting"],
    },
    {
      icon: "calendar",
      title: "Company Secretaries",
      text: "ROC filings, event-based changes, board documents and certification of incorporation filings.",
      categories: ["corporate-compliance", "business-incorporation"],
    },
    {
      icon: "badge",
      title: "Registered trademark and patent agents",
      text: "Trademark, copyright, patent and design filings, with advocates where a matter needs one.",
      categories: ["intellectual-property"],
    },
    {
      icon: "building",
      title: "The MVJC team",
      text: "Incorporation, licences and registrations, non-profit registrations and business consulting.",
      categories: ["business-incorporation", "licences-registrations", "ngo-trust-society", "business-consulting"],
    },
  ],
};
