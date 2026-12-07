import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal.jsx";
import { SERVICE_GROUPS } from "@/data/services.js";
import { pad2 } from "@/lib/format.js";

// 6. Services: one row per service group, each linking to its block on the Services page.
export default function ServicesOverview() {
  return (
    <section className="lx-services">
      <div className="lx-container">
        <Reveal className="lx-services-head">
          <p className="lx-eyebrow">Services</p>
          <h2 className="lx-h2">Everything Your Business Needs, Under One Roof</h2>
        </Reveal>
        <div className="lx-service-list">
          {SERVICE_GROUPS.map((g, i) => (
            <Reveal key={g.id} delay={i * 60}>
              <Link to={`/services#${g.id}`} className="lx-service-row">
                <span className="lx-service-n">{pad2(i + 1)}</span>
                <span className="lx-service-t">{g.title}</span>
                <span className="lx-service-l">{g.line}</span>
                <span className="lx-service-a" aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
