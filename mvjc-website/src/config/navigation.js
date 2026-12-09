// Header, mobile menu and footer links (brief, section 2). Services is the mega menu: its
// columns come from src/data/catalogue.js (MENU_COLUMNS) and its journey strip from
// src/data/journeys.js. Page titles and descriptions live in shared/routes.js.
import { SITE } from "@/config/site.js";
import { LEGAL_PAGES, legalPath } from "@/data/legal.js";

export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services", mega: true },
  { to: "/who-we-serve", label: "Who We Serve" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact Us" },
];

export const CONSULTATION_LINK = { to: "/consultation", label: "Get a Consultation" };

// Footer column 4 (brief): Company. Careers shows only once its page exists.
export const COMPANY_LINKS = [
  { to: "/about", label: "About" },
  { to: "/who-we-serve", label: "Who We Serve" },
  { to: "/resources", label: "Resources" },
  ...(SITE.careersUrl ? [{ href: SITE.careersUrl, label: "Careers" }] : []),
  { to: "/contact", label: "Contact" },
];

// Footer bottom bar (brief): the four legal pages.
export const LEGAL_LINKS = LEGAL_PAGES.map((l) => ({ to: legalPath(l.id), label: l.name }));
