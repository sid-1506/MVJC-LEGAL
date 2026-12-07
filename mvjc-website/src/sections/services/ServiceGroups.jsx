import Reveal from "@/components/ui/Reveal.jsx";
import { SERVICE_GROUPS } from "@/data/services.js";
import { pad2 } from "@/lib/format.js";

// Every service group with its full list (each block's id is linked from the Home page).
export default function ServiceGroups() {
  return (
    <section className="lx-section">
      <div className="lx-container">
        {SERVICE_GROUPS.map((g, i) => (
          <Reveal key={g.id} id={g.id} className="lx-service-block">
            <div className="lx-service-block-head">
              <span className="lx-service-n">{pad2(i + 1)}</span>
              <div>
                <h2 className="lx-h3">{g.title}</h2>
                <p className="lx-muted">{g.line}</p>
              </div>
            </div>
            <ul className="lx-ticks">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
