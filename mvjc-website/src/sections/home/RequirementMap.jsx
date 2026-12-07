import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal.jsx";
import ScrollBadge from "@/components/ui/ScrollBadge.jsx";
import { CURVE_PANELS } from "@/data/home.js";

// 4. Requirement map: headline with inline images, then a curved strip of sector photos.
export default function RequirementMap() {
  return (
    <section className="lx-curve-sec" aria-labelledby="lx-curve-title">
      <div className="lx-curve-badge">
        <ScrollBadge target="#process" />
      </div>
      <Reveal className="lx-container lx-curve-head">
        <h2 id="lx-curve-title" className="lx-curve-title">
          Every Licence{" "}
          <span className="lx-inline-statue" aria-hidden="true">
            <img src="/images/lady-justice.webp" alt="" width="1000" height="1064" loading="lazy" decoding="async" />
          </span>{" "}
          Your Business Needs, <em>Mapped</em> And Managed{" "}
          <span className="lx-inline-pill" aria-hidden="true">
            <img src="/images/pill-signing.webp" alt="" width="400" height="200" loading="lazy" decoding="async" />
          </span>
        </h2>
        <p className="lx-curve-sub">
          Specialist desks for food, hospitality, pharma, cosmetics, real estate, manufacturing and import-export. We confirm the requirements for your state and city before we start.
        </p>
        <Link to="/contact" className="lx-btn lx-btn-pill">
          Get Your Requirement Map <span aria-hidden="true">↗</span>
        </Link>
      </Reveal>

      <Reveal className="lx-curve" delay={120}>
        <div className="lx-curve-track">
          {CURVE_PANELS.map((p) => (
            <figure key={p.img} className="lx-curve-panel">
              <img src={`/images/sectors/${p.img}.webp`} alt={p.alt} width="800" height="600" loading="lazy" decoding="async" />
              <figcaption>{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
