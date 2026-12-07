import { Link } from "react-router-dom";
import { SITE, DISCLAIMER } from "@/config/site.js";
import { NAV_LINKS, POLICY_LINKS } from "@/config/navigation.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";

export default function Footer() {
  return (
    <footer className="lx-footer">
      {/* ASCII-dithered classical painting (Panini, 1740s, public domain), made by scripts/build-images.py */}
      <picture className="lx-ascii" aria-hidden="true">
        <source media="(max-width: 640px)" srcSet="/images/ascii-banner-mobile.webp" type="image/webp" />
        <img
          src="/images/ascii-banner-desktop.webp"
          width="2400"
          height="800"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>

      <div className="lx-footer-main">
        <div className="lx-container">
          <div className="lx-footer-top">
            <div className="lx-footer-brand">
              <span className="lx-logo-plate">
                <img src="/images/logo-mvjc.webp" alt={SITE.name} width="1255" height="247" loading="lazy" />
              </span>
              <p>Registrations, licences and compliance, handled by one accountable team, with support that continues after the work is done.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href={telHref}>{SITE.phone}</a></li>
                <li><a href={mailtoHref}>{SITE.email}</a></li>
                <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li className="lx-footer-addr">{SITE.address}</li>
              </ul>
            </div>
            <div>
              <h4>Policies</h4>
              <ul>
                {POLICY_LINKS.map((l) => (
                  <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lx-footer-word" aria-hidden="true">MVJC</div>

          <div className="lx-footer-bottom">
            <p className="lx-disclaimer">{DISCLAIMER}</p>
            <p>© {new Date().getFullYear()} {SITE.name} Pvt Ltd. {SITE.tagline}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
