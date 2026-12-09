// Page content for individual service pages, keyed by the service's slug (src/data/catalogue.js).
// The page structure is fixed (brief, section 5); MVJC fills in the content. Every field is
// optional, and a section with no content is not shown. Do not add fees, timelines, document
// lists or claims that the firm has not confirmed.
//
// Fields:
//   benefit       one line under the service name in the banner
//   timeline      "Expected timeline" in the At a glance box
//   feeFrom       "Fees starting from", e.g. "₹4,999" (otherwise the box says "Get a quote")
//   whoFor        "Who it's for" in the At a glance box
//   overview      [paragraphs], 150 to 250 words in all
//   eligibility   [points]: who needs it
//   benefits      [points], 4 to 6
//   documents     [points]: documents required
//   checklistPdf  "/checklists/<file>.pdf": adds the "Download checklist (PDF)" button
//   process       [{ title, text }], 4 to 6 steps from enquiry to delivery
//   deliverables  [points]: what you receive
//   extras        [{ title, items: [{ name, text }] }]: short explainers shown after the overview
//   faqs          [{ q, a }], 6 to 10 (marked up for Google FAQ results)
//   related       [slugs]: three related services (otherwise the next services in the same category)
//
// The entries below reuse wording the client approved for the earlier version of the site.

const FSSAI_OVERVIEW = [
  "Food businesses need an FSSAI registration or licence before they start. We confirm which one applies to you and manage the application, renewal and changes.",
];
const FSSAI_FAQ = {
  q: "Who needs FSSAI registration?",
  a: "Every food business needs it: anyone who makes, stores, transports, distributes, sells or serves food, including restaurants, cloud kitchens, caterers, home bakers and online food sellers. Whether you need a Basic Registration, a State Licence or a Central Licence depends mainly on your turnover and the kind of activity.",
};
const STRUCTURE_FAQ = {
  q: "Private Limited Company or LLP: which should I choose?",
  a: "A Private Limited Company suits businesses that plan to raise investment, add shareholders or issue shares to employees. An LLP suits professionals and partners who want limited liability with fewer yearly formalities. The right choice depends on your funding plans, the number of owners and how you want to share profits. We explain both in plain words before you decide.",
};
const ANNUAL_FAQ = {
  q: "What does annual compliance mean?",
  a: "Every company and LLP must file certain returns each year with the Registrar of Companies (ROC), even in a year with little or no business. For a company this includes its financial statements and annual return; for an LLP, its annual return and statement of accounts. Directors also keep their DIR-3 KYC up to date. We keep a calendar for you and send reminders 30, 15 and 7 days before each due date.",
};
const TM_TIME_FAQ = {
  q: "How long does trademark registration generally take?",
  a: "The application can be filed soon after the search and documents are ready, and you may use ™ once it is filed. Registration itself generally takes several months, and longer if the Registry raises an objection or someone opposes the mark. Timelines depend on government processing.",
};
const TM_SYMBOL_FAQ = {
  q: "What is the difference between ™ and ®?",
  a: "™ shows that you claim a mark as yours or have applied to register it. It can be used before registration. ® may be used only after the mark is registered. Using ® on an unregistered mark is not permitted.",
};

export const SERVICE_CONTENT = {
  "private-limited-company": {
    faqs: [STRUCTURE_FAQ],
    related: ["gst-registration", "trademark-registration", "annual-roc-filing-for-companies"], // brief, section 5
  },
  "limited-liability-partnership-llp": { faqs: [STRUCTURE_FAQ] },
  "trademark-search": {
    overview: ["We search the register before you invest in a name, so you know whether it is free to file."],
  },
  "trademark-registration": {
    overview: [
      "We search the register before you invest in a name, file the application in the right class and handle replies, oppositions and renewals.",
    ],
    extras: [
      {
        title: "Types of trademark",
        items: [
          { name: "Word Mark", text: "Protects the name itself, in any style or lettering." },
          { name: "Logo / Device Mark", text: "Protects a logo, symbol or drawing as it appears." },
          { name: "Combined Mark", text: "Protects the name and the logo together, as one mark." },
          { name: "Sound / Shape marks", text: "Protects a distinctive sound, or the shape of goods or packaging." },
        ],
      },
      {
        title: "™ and ®",
        items: [
          { name: "™", text: "You have applied for the mark, or you claim it as yours. It can be used before registration." },
          { name: "®", text: "The mark is registered. It may be used only after the registration is granted." },
        ],
      },
    ],
    faqs: [TM_TIME_FAQ, TM_SYMBOL_FAQ],
  },
  "gst-registration": {
    faqs: [
      {
        q: "When is GST registration mandatory?",
        a: "It becomes mandatory once your yearly turnover crosses the limit set under GST law, which is different for goods and for services and for some states. Certain businesses must register whatever their turnover, for example many that sell to other states or through online marketplaces. We check which rule applies to you.",
      },
    ],
  },
  "fssai-basic-registration": { overview: FSSAI_OVERVIEW, faqs: [FSSAI_FAQ] },
  "fssai-state-licence": { overview: FSSAI_OVERVIEW, faqs: [FSSAI_FAQ] },
  "fssai-central-licence": { overview: FSSAI_OVERVIEW, faqs: [FSSAI_FAQ] },
  "annual-roc-filing-for-companies": { faqs: [ANNUAL_FAQ] },
  "llp-annual-compliance": { faqs: [ANNUAL_FAQ] },
  "director-kyc": { faqs: [ANNUAL_FAQ] },
  "compliance-calendar-management": {
    overview: ["Yearly filings, KYC and changes for companies and LLPs, with a compliance calendar that reminds you 30, 15 and 7 days before each due date."],
  },
  "filing-renewal-reminders": {
    overview: ["Reminders 30, 15 and 7 days before every due date on your compliance calendar."],
  },
};

export const contentFor = (slug) => SERVICE_CONTENT[slug] || {};
