import Breadcrumbs from "@/components/ui/Breadcrumbs.jsx";
import { Pill, TwoTone } from "@/components/ui/Section.jsx";

// The banner at the top of every inner page: breadcrumb, a pill label, the page's one H1, a short
// description and the page's buttons. `aside` sits on the right on wide screens.
export default function PageBanner({ crumbs, label, title, parts, text, actions, aside, children }) {
  return (
    <section className="lx-section is-paper lx-banner" aria-labelledby="page-title">
      <div className="lx-shell">
        <Breadcrumbs crumbs={crumbs} />
        <div className={`lx-banner-grid ${aside ? "has-aside" : ""}`}>
          <div className="lx-banner-main">
            {label && <Pill className="lx-enter">{label}</Pill>}
            <h1 id="page-title" className="lx-h1 lx-enter" style={{ "--d": "60ms" }}>
              <TwoTone parts={parts} text={title} />
            </h1>
            {text && <p className="lx-banner-text lx-enter" style={{ "--d": "120ms" }}>{text}</p>}
            {children}
            {actions && <div className="lx-actions lx-enter" style={{ "--d": "180ms" }}>{actions}</div>}
          </div>
          {aside && <div className="lx-banner-aside lx-enter" style={{ "--d": "200ms" }}>{aside}</div>}
        </div>
      </div>
    </section>
  );
}
