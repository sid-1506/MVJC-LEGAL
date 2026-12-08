// Main navigation, used by the header, the mobile menu and the footer.
export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

// Policy links in the footer (all point to the placeholders on the Contact page for now).
export const POLICY_LINKS = ["Privacy policy", "Terms of use", "Disclaimer", "Cookie notice"].map((label) => ({
  to: "/contact#policies",
  label,
}));

// Page titles and descriptions (src/hooks/useSeo.js, sitemap). `source` is the page's file, which
// the server uses to find its built script (server/app.js); `photo` is its title photograph
// (src/data/heroes.js), which the server preloads.
export const PAGES = {
  home: {
    source: "src/pages/Home.jsx",
    photo: "home",
    path: "/",
    title: "MVJC Legal Consultancy | From Business Formation to Business Growth",
    description:
      "Company and LLP registration, GST, trademark, FSSAI licences and yearly compliance, handled by one accountable team. Book a free consultation with MVJC.",
  },
  about: {
    source: "src/pages/About.jsx",
    photo: "about",
    path: "/about",
    title: "About MVJC | Mastery, Vision, Journey, Clarity",
    description:
      "MVJC is a business setup, licensing and compliance consultancy. One Relationship Manager, seven sector desks and CA, CS and legal professional support under one roof.",
  },
  services: {
    source: "src/pages/Services.jsx",
    photo: "services",
    path: "/services",
    title: "Services | Registration, GST, Trademark, FSSAI and Compliance | MVJC",
    description:
      "Private Limited, OPC and LLP registration, GST services, trademark registration, FSSAI licences, ROC annual filing, advisory and business documents.",
  },
  contact: {
    source: "src/pages/Contact.jsx",
    photo: "contact",
    path: "/contact",
    title: "Contact MVJC | Call, WhatsApp or Send an Enquiry",
    description: "Call or WhatsApp MVJC on +91 96991 84767, or send an enquiry. A team member explains the next step in plain words.",
  },
};
