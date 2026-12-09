import { SITE } from "@/config/site.js";
import Logo from "@/components/ui/Logo.jsx";

// The brand lockup: the supplied shield-and-pillar icon (never redrawn) beside the name set in
// text. The supplied wordmark reads "MVJC Legal Consultancy", so until the client sends a logo
// with the new name ("MVJC Legal & Business Consultancy") the name is typeset next to the icon.
// tone: "light" (on paper: burgundy icon, ink text) or "dark" (on charcoal: gold icon, paper text).
// meaning: also show "Mastery. Vision. Justice. Clarity." under the name.
export default function BrandMark({ tone = "light", meaning = false, className = "", decorative = false }) {
  return (
    <span className={`lx-brandmark is-${tone} ${className}`}>
      <Logo variant={tone === "dark" ? "icon-gold" : "icon-burgundy"} className="lx-brandmark-icon" decorative />
      <span className="lx-brandmark-text" aria-hidden={decorative || undefined}>
        <span className="lx-brandmark-name">{SITE.shortName}</span>{" "}
        <span className="lx-brandmark-sub">Legal &amp; Business Consultancy</span>
        {meaning && (
          <>
            {" "}
            <span className="lx-brandmark-meaning">{SITE.meaning}</span>
          </>
        )}
      </span>
    </span>
  );
}
