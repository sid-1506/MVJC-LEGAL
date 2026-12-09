// Every page of the site, in one list: its address, kind, title tag, meta description and
// breadcrumb trail. The browser (src/App.jsx, page head tags), the build (one HTML file per
// page, sitemap) and the Express server (head tags per request) all read this list, so a page
// added to the catalogue gets its address, title and sitemap entry everywhere at once.
import { SITE } from "../src/config/site.js";
import { CATEGORIES, SERVICES, categoryById, categoryPath } from "../src/data/catalogue.js";
import { contentFor } from "../src/data/service-content.js";
import { JOURNEYS, journeyPath } from "../src/data/journeys.js";
import { ARTICLES, articlePath } from "../src/data/resources.js";
import { LEGAL_PAGES, legalPath } from "../src/data/legal.js";

const HOME = { name: "Home", path: "/" };
const SERVICES_CRUMB = { name: "Services", path: "/services" };

// `source` is the page component's file: the build and the server use it to name the page's own
// script in the HTML, so the browser fetches it together with the main script.
const page = (r) => ({ crumbs: [HOME, { name: r.name, path: r.path }], noindex: false, ...r });

export const ROUTES = [
  {
    kind: "home",
    path: "/",
    name: "Home",
    source: "src/pages/Home.jsx",
    title: `${SITE.brandName} | ${SITE.tagline}`,
    description:
      "From company incorporation and trademark protection to licences, legal documentation and ongoing compliance, MVJC supports your business at every stage.",
    crumbs: [],
    organisation: true,
    noindex: false,
  },
  page({
    kind: "about",
    path: "/about",
    name: "About Us",
    source: "src/pages/About.jsx",
    title: `About MVJC | ${SITE.meaning}`,
    description: SITE.description,
  }),
  page({
    kind: "services",
    path: "/services",
    name: "Services",
    source: "src/pages/Services.jsx",
    title: "Services | Incorporation, Legal Documentation, IPR, Licences & Compliance | MVJC",
    description:
      "Business incorporation, legal consultancy and documentation, intellectual property, licences and registrations, corporate compliance, GST and tax, NGO registration and business consulting.",
  }),
  ...CATEGORIES.map((c) => ({
    kind: "category",
    path: categoryPath(c.id),
    name: c.name,
    category: c.id,
    source: "src/pages/Category.jsx",
    title: `${c.title} Services in India | MVJC`,
    description: `${c.description} Handled by: ${c.handledBy}`,
    crumbs: [HOME, SERVICES_CRUMB, { name: c.name, path: categoryPath(c.id) }],
    noindex: false,
  })),
  ...SERVICES.map((s) => {
    const c = categoryById(s.category);
    const content = contentFor(s.slug);
    return {
      kind: "service",
      path: s.path,
      name: s.title,
      service: s.slug,
      category: s.category,
      source: "src/pages/Service.jsx",
      title: `${s.title} in India | Fees, Process & Documents | MVJC`,
      description: `${s.title} with MVJC${content.benefit ? `: ${content.benefit}` : "."} Part of ${c.name}. Handled by: ${c.handledBy} Ask for a quote by phone, WhatsApp or the enquiry form.`,
      crumbs: [HOME, SERVICES_CRUMB, { name: c.name, path: categoryPath(c.id) }, { name: s.title, path: s.path }],
      faqs: content.faqs || [],
      noindex: false,
    };
  }),
  ...JOURNEYS.map((j) =>
    page({
      kind: "journey",
      path: journeyPath(j.id),
      name: j.name,
      journey: j.id,
      source: "src/pages/Journey.jsx",
      title: `${j.name}: ${j.line.replace(/\.$/, "")} | MVJC`,
      description: `${j.line} ${j.bundles}. The steps in order, each with its service page.`,
    })
  ),
  page({
    kind: "who",
    path: "/who-we-serve",
    name: "Who We Serve",
    source: "src/pages/WhoWeServe.jsx",
    title: "Who We Serve | Entrepreneurs, Startups, Companies, MSMEs & NGOs | MVJC",
    description:
      "The registrations, licences and compliance work most relevant to entrepreneurs, startups, companies, LLPs, MSMEs, retail, manufacturing, pharma, food businesses, NGOs and institutions.",
  }),
  page({
    kind: "resources",
    path: "/resources",
    name: "Resources",
    source: "src/pages/Resources.jsx",
    title: "Resources: Guides, Checklists & FAQs | MVJC",
    description: "Answers to common questions on business registration, trademarks, FSSAI, GST and annual compliance, with links to each service.",
  }),
  ...ARTICLES.map((a) => ({
    kind: "article",
    path: articlePath(a.slug),
    name: a.title,
    article: a.slug,
    source: "src/pages/Article.jsx",
    title: `${a.title} | MVJC`,
    description: a.summary,
    crumbs: [HOME, { name: "Resources", path: "/resources" }, { name: a.title, path: articlePath(a.slug) }],
    noindex: false,
  })),
  page({
    kind: "contact",
    path: "/contact",
    name: "Contact Us",
    source: "src/pages/Contact.jsx",
    title: "Contact MVJC | Call, WhatsApp or Send an Enquiry",
    description: `Call or WhatsApp MVJC on ${SITE.phone}, or send an enquiry. ${SITE.tagline}`,
    organisation: true,
  }),
  page({
    kind: "consultation",
    path: "/consultation",
    name: "Get a Consultation",
    source: "src/pages/Consultation.jsx",
    title: "Get a Consultation | MVJC",
    description: "Choose a date and time and how you would like to talk: a call, a video call or an office visit. Our team confirms the slot.",
  }),
  ...LEGAL_PAGES.map((l) =>
    page({
      kind: "legal",
      path: legalPath(l.id),
      name: l.name,
      legal: l.id,
      source: "src/pages/Legal.jsx",
      title: `${l.name} | MVJC`,
      description: l.description,
    })
  ),
  page({
    kind: "thanks",
    path: "/thank-you",
    name: "Thank You",
    source: "src/pages/ThankYou.jsx",
    title: "Thank You | MVJC",
    description: "Your enquiry has reached MVJC. Here is what happens next.",
    noindex: true,
  }),
];

// The page shown for any address that is not in the list (written to dist/404.html).
export const NOT_FOUND = {
  kind: "notFound",
  path: "/404",
  name: "Page not found",
  source: "src/pages/NotFound.jsx",
  title: "Page Not Found | MVJC",
  description: "This page does not exist. Find a service or contact MVJC.",
  crumbs: [],
  noindex: true,
};

const BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

// The route for an address ("/about/" and "/about" are the same page), or NOT_FOUND.
export const routeForPath = (pathname = "/") => {
  const clean = String(pathname).replace(/\/+$/, "") || "/";
  return BY_PATH.get(clean) || NOT_FOUND;
};
