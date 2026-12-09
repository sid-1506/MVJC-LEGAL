import { CATEGORIES, SERVICES, categoryById, categoryPath } from "@/data/catalogue.js";
import { JOURNEYS, journeyPath } from "@/data/journeys.js";
import { ARTICLES, articlePath } from "@/data/resources.js";
import { AUDIENCES } from "@/data/audiences.js";

// Everything the site search can find, built once from the same data the pages use:
// services, categories, journeys, client types, articles and the main pages.
const PAGES = [
  { title: "About Us", path: "/about", kind: "Page", text: "about mvjc mastery vision justice clarity network advocates chartered accountants company secretaries" },
  { title: "Who We Serve", path: "/who-we-serve", kind: "Page", text: "clients industries" },
  { title: "Resources and FAQs", path: "/resources", kind: "Page", text: "faq questions answers guides checklists articles" },
  { title: "Contact Us", path: "/contact", kind: "Page", text: "phone call whatsapp email address enquiry" },
  { title: "Get a Consultation", path: "/consultation", kind: "Page", text: "book appointment meeting call video" },
];

const ENTRIES = [
  ...SERVICES.map((s) => ({
    title: s.title,
    path: s.path,
    kind: categoryById(s.category).name,
    text: `${s.name} ${s.note || ""} ${s.group}`,
  })),
  ...CATEGORIES.map((c) => ({ title: c.name, path: categoryPath(c.id), kind: "Service category", text: `${c.title} ${c.description}` })),
  ...JOURNEYS.map((j) => ({ title: j.name, path: journeyPath(j.id), kind: "Journey", text: `${j.line} ${j.bundles}` })),
  ...AUDIENCES.map((a) => ({ title: a.name, path: `/who-we-serve#${a.id}`, kind: "Who we serve", text: a.text })),
  ...ARTICLES.map((a) => ({ title: a.title, path: articlePath(a.slug), kind: "Article", text: a.summary })),
  ...PAGES,
].map((e) => ({ ...e, hay: `${e.title} ${e.kind} ${e.text}`.toLowerCase(), titleLc: e.title.toLowerCase() }));

// Every word typed must appear somewhere in the entry. Matches in the title rank first.
export function search(query, limit = 12) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return ENTRIES.filter((e) => words.every((w) => e.hay.includes(w)))
    .map((e) => ({ e, score: (e.titleLc.startsWith(words[0]) ? 0 : 2) + (words.every((w) => e.titleLc.includes(w)) ? 0 : 1) }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ e }) => e);
}

// Shown before anything is typed.
export const SUGGESTIONS = ["Private Limited Company", "Trademark Registration", "GST Registration", "FSSAI", "Annual ROC Filing"];
