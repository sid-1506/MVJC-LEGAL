// Main navigation, used by the header, the mobile menu and the footer.
// `hash: true` marks in-page links (plain <Link>, never shown as the active page).
export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/#about", label: "About", hash: true },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

// Policy links in the footer (all point to the placeholders on the Contact page for now).
export const POLICY_LINKS = ["Privacy policy", "Terms of use", "Disclaimer", "Cookie notice"].map((label) => ({
  to: "/contact#policies",
  label,
}));
