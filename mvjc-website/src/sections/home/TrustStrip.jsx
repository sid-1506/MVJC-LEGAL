import { TRUST_FIGURES } from "@/config/site.js";

// 3.2 Trust strip (brief): real figures only, so it stays hidden until the client confirms them.
export default function TrustStrip() {
  if (!TRUST_FIGURES.length) return null;
  return (
    <section className="lx-trust" aria-label="MVJC in figures">
      <ul className="lx-shell lx-stats">
        {TRUST_FIGURES.map((f) => (
          <li key={f.label}>
            <span className="lx-stat-value">{f.value}</span>
            <span className="lx-stat-label">{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
