import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { CONSULTATION_LINK, NAV_LINKS } from "@/config/navigation.js";
import { CATEGORIES, categoryPath, menuHref } from "@/data/catalogue.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";
import useFocusTrap from "@/hooks/useFocusTrap.js";
import useScrollLock from "@/hooks/useScrollLock.js";
import Icon from "@/components/ui/Icon.jsx";

// Menu panel under 1024px (brief, section 2: Services opens as an accordion by category).
export default function MobileMenu({ open, onClose, toggleRef }) {
  const [services, setServices] = useState(false);
  const [category, setCategory] = useState(null);
  const panel = useRef(null);
  useScrollLock(open);
  useFocusTrap(open, panel, { extraRefs: [toggleRef], onEscape: onClose });

  return (
    <div id="lx-mobile-menu" ref={panel} className={`lx-mmenu ${open ? "is-open" : ""}`} {...(open ? {} : { inert: "" })} aria-label="Menu" role="dialog" aria-modal="true">
      <nav aria-label="Main">
        <ul className="lx-mmenu-list">
          {NAV_LINKS.map((l) =>
            l.mega ? (
              <li key={l.to}>
                <div className="lx-mmenu-row">
                  <NavLink to={l.to} className="lx-mmenu-link">{l.label}</NavLink>
                  <button type="button" className="lx-icon-btn" aria-expanded={services} aria-controls="lx-mmenu-services" aria-label="Show service categories" onClick={() => setServices((s) => !s)}>
                    <Icon name="chevronDown" size={20} className={services ? "is-flipped" : ""} />
                  </button>
                </div>
                <div className={`lx-acc ${services ? "is-open" : ""}`} {...(services ? {} : { inert: "" })}>
                <div className="lx-acc-in">
                <ul id="lx-mmenu-services" className="lx-mmenu-sub">
                  {CATEGORIES.map((c) => {
                    const isOpen = category === c.id;
                    return (
                      <li key={c.id}>
                        <button type="button" className="lx-mmenu-cat" aria-expanded={isOpen} onClick={() => setCategory(isOpen ? null : c.id)}>
                          <Icon name={c.icon} size={18} />
                          <span>{c.name}</span>
                          <Icon name="chevronDown" size={16} className={isOpen ? "is-flipped" : ""} />
                        </button>
                        <div className={`lx-acc ${isOpen ? "is-open" : ""}`} {...(isOpen ? {} : { inert: "" })}>
                        <div className="lx-acc-in">
                        <ul className="lx-mmenu-items">
                          {c.menu.map(([label, target]) => (
                            <li key={label}>
                              <Link to={menuHref(c.id, target)}>{label}</Link>
                            </li>
                          ))}
                          <li>
                            <Link to={categoryPath(c.id)} className="lx-mmenu-all">
                              View all {c.name} <Icon name="arrowRight" size={14} />
                            </Link>
                          </li>
                        </ul>
                        </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                </div>
                </div>
              </li>
            ) : (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className="lx-mmenu-link">{l.label}</NavLink>
              </li>
            )
          )}
        </ul>
      </nav>
      <div className="lx-mmenu-foot">
        <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-gold">{CONSULTATION_LINK.label}</Link>
        <div className="lx-mmenu-contact">
          <a href={telHref} className="lx-btn lx-btn-outline">
            <Icon name="phone" size={18} /> Call
          </a>
          <a href={whatsappHref()} className="lx-btn lx-btn-outline" target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        </div>
        <p className="lx-mmenu-meaning">{SITE.meaning}</p>
      </div>
    </div>
  );
}
