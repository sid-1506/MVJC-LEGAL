import { Link } from "react-router-dom";
import { SITE, DISCLAIMER } from "@/config/site.js";
import { NAV_LINKS, POLICY_LINKS } from "@/config/navigation.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import Logo from "@/components/ui/Logo.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons.jsx";

// Dark burgundy footer: gold logo, legal name, disclaimer, policies, Call and WhatsApp.
// The scroll doodle finishes here: its line moves to the right margin in the footer's top
// padding, ends at [data-doodle-end] and the stamp lands.
export default function Footer() {
  return (
    <footer className="lx-footer lx-dark" data-dark data-doodle-cross="right">
      <Logo variant="icon-gold" className="lx-watermark lx-footer-mark" decorative loading="lazy" aria-hidden="true" />
      <div className="lx-container">
        <Reveal group className="lx-footer-lead">
          <div>
            <p className="lx-label lx-fade">{SITE.meaning}</p>
            <p className="lx-footer-tagline lx-fade" style={{ "--i": 1 }}>{SITE.tagline}</p>
            <div className="lx-footer-actions lx-fade" style={{ "--i": 2 }}>
              <a className="lx-btn lx-btn-gold" href={telHref}>
                <PhoneIcon size={18} /> Call {SITE.phone}
              </a>
              <a className="lx-btn lx-btn-outline" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <div className="lx-footer-stamp" data-doodle-end data-doodle-stamp>
            <RegisteredStamp text="BUSINESS REGISTERED ✓" size={132} tone="gold" />
          </div>
        </Reveal>

        <hr className="lx-rule lx-footer-rule" />

        <div className="lx-footer-top">
          <div className="lx-footer-brand">
            <Link to="/" aria-label={`${SITE.brandName}, home`}>
              <Logo variant="stacked-gold" className="lx-footer-logo" loading="lazy" />
            </Link>
            <p>Registrations, licences and compliance, handled by one accountable team, with support that continues after the work is done.</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="lx-footer-h">Quick Links</h2>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="lx-footer-h">Contact</h2>
            <ul>
              <li><a href={telHref} aria-label={`Call ${SITE.shortName} on ${SITE.phone}`}>{SITE.phone}</a></li>
              <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>WhatsApp</a></li>
              {mailtoHref && <li><a href={mailtoHref}>{SITE.email}</a></li>}
              {SITE.address && <li className="lx-footer-addr">{SITE.address}</li>}
              {SITE.hours && <li className="lx-footer-addr">{SITE.hours}</li>}
            </ul>
          </div>
          <nav aria-label="Policies">
            <h2 className="lx-footer-h">Policies</h2>
            <ul>
              {POLICY_LINKS.map((l) => (
                <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="lx-footer-bottom">
          <p className="lx-disclaimer">{DISCLAIMER}</p>
          <p>© {new Date().getFullYear()} {SITE.legalName}. {SITE.tagline}.</p>
        </div>
      </div>
    </footer>
  );
}
