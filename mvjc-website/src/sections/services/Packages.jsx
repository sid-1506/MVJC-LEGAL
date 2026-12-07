import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal.jsx";
import { PACKAGES } from "@/data/services.js";

// Packages and retainers (prices on request).
export default function Packages() {
  return (
    <section className="lx-section" id="packages">
      <div className="lx-container">
        <Reveal>
          <p className="lx-eyebrow">Packages</p>
          <h2 className="lx-h2">Start With A Package, Stay With A Retainer</h2>
          <p className="lx-muted">Prices on request, confirmed in your written proposal.</p>
        </Reveal>
        <div className="lx-grid-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} className="lx-card" delay={(i % 3) * 70}>
              <h3>{p.name}</h3>
              <p className="lx-muted">{p.text}</p>
              <Link to="/contact" className="lx-link">Request a quote ↗</Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
