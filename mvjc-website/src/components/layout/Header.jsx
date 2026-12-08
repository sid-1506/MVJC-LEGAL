import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { NAV_LINKS } from "@/config/navigation.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import { subscribe } from "@/motion";
import Logo, { logoSrc } from "@/components/ui/Logo.jsx";
import { Arrow } from "@/components/ui/Icons.jsx";
import useFocusTrap from "@/hooks/useFocusTrap.js";
import useMediaQuery from "@/hooks/useMediaQuery.js";
import useScrollLock from "@/hooks/useScrollLock.js";

// Header. Over the dark photograph it is transparent with the gold logo and paper-white links;
// once the photograph has scrolled past it becomes a paper bar with backdrop blur and the dark
// ink logo (a cross-fade). Every page starts with a dark title block marked data-hero.
export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const location = useLocation();
  const wide = useMediaQuery("(min-width: 768px)");

  // Header state comes from the shared scroll loop: one measurement, no layout reads on scroll.
  useEffect(() => {
    let heroBottom = null;
    let last = null;
    return subscribe({
      measure(s) {
        const hero = document.querySelector("[data-hero]");
        heroBottom = hero ? hero.getBoundingClientRect().bottom + s.y : null;
      },
      update(s) {
        if (heroBottom === null) return;
        const next = s.y > heroBottom - 96;
        if (next !== last) {
          last = next;
          setSolid(next);
        }
      },
    });
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Close whenever the route changes (covers every link inside the menu).
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);

  // Close if the viewport grows to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // While open: lock page scroll, trap focus (toggle + menu), close on Esc.
  useScrollLock(open);
  useFocusTrap(open, menuRef, { extraRefs: [toggleRef], onEscape: () => close(true) });

  return (
    <>
      <header className={`lx-header lx-enter-header ${solid || open ? "is-solid" : "is-clear lx-on-dark"} ${open ? "is-menu-open" : ""}`}>
        <div className="lx-header-bg" aria-hidden="true" />
        <div className="lx-header-inner">
          <Link to="/" className="lx-brand" aria-label={`${SITE.brandName}, home`} onClick={() => close()}>
            {wide ? (
              <span className="lx-brand-full">
                <Logo variant="horizontal-gold" className="lx-brand-gold" fetchpriority="high" />
                <Logo variant="horizontal-dark" className="lx-brand-dark" decorative />
                <span className="lx-sweep-mask lx-enter-sweep" style={{ "--sweep-src": `url(${logoSrc("horizontal-gold")})` }} aria-hidden="true" />
              </span>
            ) : (
              <span className="lx-brand-compact">
                <span className="lx-brand-icon">
                  <Logo variant="icon-gold" className="lx-brand-gold" fetchpriority="high" />
                  <Logo variant="icon-burgundy" className="lx-brand-dark" decorative />
                </span>
                <span className="lx-brand-name" aria-hidden="true">{SITE.shortName}</span>
              </span>
            )}
          </Link>

          <nav className="lx-nav" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.label} to={l.to} end={l.end}>{l.label}</NavLink>
            ))}
          </nav>

          <Link to="/contact#enquiry" className="lx-link lx-nav-cta">
            Book a Consultation <Arrow />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className={`lx-toggle ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="lx-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="lx-bars" aria-hidden="true"><span /><span /><span /></span>
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu. A sibling of the header so the header's backdrop-filter
          cannot trap it, and inert while closed so keyboard and screen readers skip it. */}
      <div
        id="lx-menu"
        ref={menuRef}
        className={`lx-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        {...(open ? {} : { inert: "", "aria-hidden": "true" })}
      >
        <nav className="lx-menu-inner" aria-label="Mobile">
          <ul className="lx-menu-links">
            {NAV_LINKS.map((l, i) => (
              <li key={l.label} style={{ "--i": i }}>
                <NavLink to={l.to} end={l.end} onClick={() => close()}>
                  <span className="lx-menu-n">{pad2(i + 1)}.</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="lx-menu-foot" style={{ "--i": NAV_LINKS.length }}>
            <Link to="/contact#enquiry" className="lx-btn lx-menu-cta" onClick={() => close()}>
              Book a Free Consultation <Arrow />
            </Link>
            <ul className="lx-menu-contact">
              <li><a href={telHref} aria-label={`Call ${SITE.shortName} on ${SITE.phone}`}>{SITE.phone}</a></li>
              {mailtoHref && <li><a href={mailtoHref}>{SITE.email}</a></li>}
              <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>WhatsApp</a></li>
            </ul>
            {SITE.hours && <p className="lx-menu-hours">{SITE.hours}</p>}
            <p className="lx-label lx-menu-tag">{SITE.meaning}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
