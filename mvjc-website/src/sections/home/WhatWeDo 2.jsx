import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { CATEGORIES, categoryPath } from "@/data/catalogue.js";
import { WHAT_WE_DO } from "@/data/home.js";
import Photo from "@/components/ui/Photo.jsx";
import Icon from "@/components/ui/Icon.jsx";

// "What We Do": the services as a row of cards you slide through, laid out like the client's
// second reference (big heading with a corner arrow, "About Us" pill and the one-line promise on
// the left, a featured photo card first, arrows and progress dashes underneath).
const DASHES = 3;

export default function WhatWeDo() {
  const track = useRef(null);
  const [pos, setPos] = useState({ start: true, end: false, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 0;
    setPos({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4, progress });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const slide = (dir) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const active = Math.min(DASHES - 1, Math.floor(pos.progress * DASHES * 0.999));

  return (
    <section className="lx-section lx-wwd" aria-labelledby="wwd-title">
      <div className="lx-shell">
        <h2 id="wwd-title" className="lx-wwd-title">
          {WHAT_WE_DO.title}
          <Icon name="arrowRight" size={30} strokeWidth={1.6} className="lx-wwd-corner" />
        </h2>

        <div className="lx-wwd-grid">
          <div className="lx-wwd-side">
            <Link to="/about" className="lx-hbtn">
              {WHAT_WE_DO.about} <Icon name="arrowUpRight" size={18} />
            </Link>
            <p className="lx-wwd-note">{SITE.secondaryLine}</p>
          </div>

          <div className="lx-wwd-main">
            <ul ref={track} className="lx-wwd-track" onScroll={measure} tabIndex={-1}>
              {CATEGORIES.map((c, i) => (
                <li key={c.id} className={i === 0 ? "is-feature" : ""}>
                  <Link to={categoryPath(c.id)} className="lx-wcard">
                    {i === 0 ? (
                      <span className="lx-wcard-photo">
                        <Photo name="documents" decorative eager sizes="300px" />
                        <span className="lx-wcard-over">{c.name}</span>
                        <span className="lx-wcard-notch" aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
                      </span>
                    ) : (
                      <span className="lx-wcard-name">{c.name}</span>
                    )}
                    <span className="lx-wcard-foot">
                      <span className="lx-wcard-line" aria-hidden="true" />
                      <span className="lx-wcard-text">{c.description}</span>
                      <span className="lx-wcard-icon" aria-hidden="true"><Icon name={c.icon} size={18} strokeWidth={1.6} /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="lx-wwd-controls">
              <div className="lx-wwd-arrows">
                <button type="button" onClick={() => slide(-1)} disabled={pos.start} aria-label="Previous services">
                  <Icon name="arrowRight" size={22} className="is-back" />
                </button>
                <button type="button" onClick={() => slide(1)} disabled={pos.end} aria-label="Next services">
                  <Icon name="arrowRight" size={22} />
                </button>
              </div>
              <div className="lx-wwd-dashes" aria-hidden="true">
                {Array.from({ length: DASHES }, (_, i) => <span key={i} className={i === active ? "is-on" : ""} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
