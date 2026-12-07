import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { NAV_LINKS } from "@/config/navigation.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import useFocusTrap from "@/hooks/useFocusTrap.js";
import useScrollLock from "@/hooks/useScrollLock.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Close whenever the route changes (covers every link inside the menu).
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);

  // Close if the viewport grows to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // While open: lock page scroll, trap focus (toggle + menu), close on Esc.
  useScrollLock(open);
  useFocusTrap(open, menuRef, { extraRefs: [toggleRef], onEscape: () => close(true) });

  return (
    <>
      <header className={`lx-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-menu-open" : ""}`}>
        <div className="lx-container lx-header-inner">
          <Link to="/" className="lx-brand" aria-label={`${SITE.name} home`} onClick={() => close()}>
            <img src="/images/logo-mvjc.webp" alt={SITE.name} width="1255" height="247" />
          </Link>

          <nav className="lx-nav" aria-label="Main">
            {NAV_LINKS.map((l) =>
              l.hash ? (
                <Link key={l.label} to={l.to}>{l.label}</Link>
              ) : (
                <NavLink key={l.label} to={l.to} end={l.end}>{l.label}</NavLink>
              )
            )}
          </nav>

          <Link to="/contact" className="lx-btn lx-nav-cta">
            Contact Us <span aria-hidden="true">↗</span>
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
            {NAV_LINKS.map((l, i) => {
              const inner = (
                <>
                  <span className="lx-menu-n">{pad2(i + 1)}</span>
                  {l.label}
                </>
              );
              return (
                <li key={l.label} style={{ "--i": i }}>
                  {l.hash ? (
                    <Link to={l.to} onClick={() => close()}>{inner}</Link>
                  ) : (
                    <NavLink to={l.to} end={l.end} onClick={() => close()}>{inner}</NavLink>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="lx-menu-foot" style={{ "--i": NAV_LINKS.length }}>
            <Link to="/contact" className="lx-btn lx-menu-cta" onClick={() => close()}>
              Contact Us <span aria-hidden="true">↗</span>
            </Link>
            <ul className="lx-menu-contact">
              <li><a href={telHref}>{SITE.phone}</a></li>
              <li><a href={mailtoHref}>{SITE.email}</a></li>
              <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
            <p className="lx-menu-hours">{SITE.hours}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
