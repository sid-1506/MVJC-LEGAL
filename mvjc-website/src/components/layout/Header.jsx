import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CONSULTATION_LINK, NAV_LINKS } from "@/config/navigation.js";
import BrandMark from "@/components/ui/BrandMark.jsx";
import Icon from "@/components/ui/Icon.jsx";
import MegaMenu from "@/components/layout/MegaMenu.jsx";
import MobileMenu from "@/components/layout/MobileMenu.jsx";
import SearchDialog from "@/components/layout/SearchDialog.jsx";

// Header (brief, section 2): the brand, the six main links, search and the "Get a Consultation" button. Services opens
// the mega menu on wide screens; under 1024px everything moves into the menu panel.
const CLOSE_DELAY = 160;

export default function Header() {
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(0);
  const megaItem = useRef(null);
  const menuBtn = useRef(null);
  const searchBtn = useRef(null);
  const location = useLocation();

  // Any page change closes the menus.
  useEffect(() => {
    setMega(false);
    setMenu(false);
  }, [location.pathname, location.hash]);

  // A soft shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc or a click outside closes the mega menu.
  useEffect(() => {
    if (!mega) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMega(false);
      megaItem.current?.querySelector("button")?.focus();
    };
    const onPointer = (e) => !megaItem.current?.contains(e.target) && setMega(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [mega]);

  const openSoon = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), CLOSE_DELAY);
  };
  // Focus leaving the Services item and its panel closes it.
  const onBlur = (e) => {
    if (!megaItem.current?.contains(e.relatedTarget)) setMega(false);
  };

  return (
    <>
      <header className={`lx-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="lx-navbar">
          <div className="lx-navbar-in">
            <Link to="/" className="lx-header-brand">
              <BrandMark />
              <span className="sr-only">, home</span>
            </Link>

            <nav className="lx-nav" aria-label="Main">
              <ul>
                {NAV_LINKS.map((l) =>
                  l.mega ? (
                    <li key={l.to} ref={megaItem} className="lx-nav-mega" onMouseEnter={openSoon} onMouseLeave={closeSoon} onBlur={onBlur}>
                      <NavLink to={l.to} className="lx-nav-link">{l.label}</NavLink>
                      <button
                        type="button"
                        className="lx-nav-toggle"
                        aria-expanded={mega}
                        aria-controls="lx-mega"
                        aria-label={`${l.label} menu`}
                        onClick={() => setMega((m) => !m)}
                      >
                        <Icon name="chevronDown" size={16} />
                      </button>
                      <MegaMenu open={mega} />
                    </li>
                  ) : (
                    <li key={l.to}>
                      <NavLink to={l.to} end={l.end} className="lx-nav-link">{l.label}</NavLink>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div className="lx-header-actions">
              <button ref={searchBtn} type="button" className="lx-icon-btn" onClick={() => setSearching(true)} aria-label="Search the site" aria-haspopup="dialog">
                <Icon name="search" size={20} />
              </button>
              <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-gold lx-btn-sm lx-header-cta">
                {CONSULTATION_LINK.label}
              </Link>
              <button
                ref={menuBtn}
                type="button"
                className="lx-icon-btn lx-menu-btn"
                aria-expanded={menu}
                aria-controls="lx-mobile-menu"
                aria-label={menu ? "Close menu" : "Open menu"}
                onClick={() => setMenu((m) => !m)}
              >
                <Icon key={menu ? "close" : "menu"} name={menu ? "close" : "menu"} size={22} className="lx-menu-ico" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu
        open={menu}
        toggleRef={menuBtn}
        onClose={() => {
          setMenu(false);
          menuBtn.current?.focus();
        }}
      />
      <SearchDialog
        open={searching}
        onClose={() => {
          setSearching(false);
          searchBtn.current?.focus();
        }}
      />
    </>
  );
}
