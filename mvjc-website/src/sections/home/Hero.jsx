import { Link } from "react-router-dom";
import { HERO } from "@/data/home.js";
import { Pill, TwoTone } from "@/components/ui/Section.jsx";
import QuickEnquiry from "@/components/forms/QuickEnquiry.jsx";
import Icon from "@/components/ui/Icon.jsx";
import { PairLink } from "@/components/ui/ArrowLink.jsx";

// 3.1 Hero (brief): pill, the headline in two tones, the brief's text, the buttons (a black pill
// with its round arrow, then a light pill), the trust line, and the quick enquiry card.
export default function Hero() {
  return (
    <section className="lx-section lx-hero" aria-labelledby="page-title">
      <div className="lx-shell">
        <div className="lx-hero-grid">
          <div className="lx-hero-main">
            <p className="lx-pill lx-enter">{HERO.label}</p>
            <h1 id="page-title" className="lx-display lx-enter" style={{ "--d": "60ms" }}>
              <TwoTone parts={HERO.headlineParts} />
            </h1>
            <p className="lx-hero-text lx-enter" style={{ "--d": "120ms" }}>{HERO.text}</p>
            <div className="lx-actions lx-enter" style={{ "--d": "180ms" }}>
              <PairLink to="/consultation">{HERO.primary}</PairLink>
              <Link to="/services" className="lx-btn lx-btn-outline">{HERO.secondary}</Link>
            </div>
            <p className="lx-hero-trust lx-enter" style={{ "--d": "240ms" }}>
              <Icon name="users" size={18} /> {HERO.trust}
            </p>
          </div>
          <div className="lx-hero-form lx-enter" style={{ "--d": "200ms" }}>
            <QuickEnquiry title={HERO.formTitle} text={HERO.formText} />
          </div>
        </div>
      </div>
    </section>
  );
}
