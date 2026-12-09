import { Link } from "react-router-dom";
import { FOOTER_DISCLAIMER, SITE } from "@/config/site.js";
import { COMPANY_LINKS, CONSULTATION_LINK, LEGAL_LINKS } from "@/config/navigation.js";
import { CATEGORIES, POPULAR_SERVICES, categoryPath } from "@/data/catalogue.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import BrandMark from "@/components/ui/BrandMark.jsx";
import Icon from "@/components/ui/Icon.jsx";

// Footer (brief, section 2): four columns (about and contact, all service categories, popular
// services, company), then the disclaimer, the legal pages and the copyright line.
// The address, email and map link appear once the client provides them (src/config/site.js).
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="lx-footer">
      <div className="lx-footer-shell">
        <div className="lx-footer-grid">
          <div className="lx-footer-about">
            <Link to="/" className="lx-footer-brand">
              <BrandMark tone="dark" meaning />
              <span className="sr-only">, home</span>
            </Link>
            <p className="lx-footer-text">{SITE.description}</p>
            <ul className="lx-footer-contact">
              {SITE.address && (
                <li>
                  <Icon name="pin" size={18} />
                  <span>{SITE.address}</span>
                </li>
              )}
              <li>
                <Icon name="phone" size={18} />
                <a href={telHref}>{SITE.phone}</a>
              </li>
              {mailtoHref && (
                <li>
                  <Icon name="mail" size={18} />
                  <a href={mailtoHref}>{SITE.email}</a>
                </li>
              )}
              <li>
                <Icon name="whatsapp" size={18} />
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              </li>
              {SITE.mapUrl && (
                <li>
                  <Icon name="map" size={18} />
                  <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">Find us on Google Maps</a>
                </li>
              )}
            </ul>
          </div>

          <nav className="lx-footer-col" aria-labelledby="footer-services">
            <h2 id="footer-services" className="lx-footer-head">Services</h2>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={categoryPath(c.id)}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lx-footer-col" aria-labelledby="footer-popular">
            <h2 id="footer-popular" className="lx-footer-head">Popular services</h2>
            <ul>
              {POPULAR_SERVICES.map(([label, to]) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lx-footer-col" aria-labelledby="footer-company">
            <h2 id="footer-company" className="lx-footer-head">Company</h2>
            <ul>
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  {l.href ? <a href={l.href}>{l.label}</a> : <Link to={l.to}>{l.label}</Link>}
                </li>
              ))}
            </ul>
            <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-gold lx-btn-sm lx-footer-cta">
              {CONSULTATION_LINK.label}
            </Link>
          </nav>
        </div>

        <p className="lx-footer-disclaimer">{FOOTER_DISCLAIMER}</p>

        <div className="lx-footer-bottom">
          <p>
            © {year} {SITE.brandName}. {SITE.tagline}
          </p>
          <ul aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
