import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal.jsx";
import DeskIcon from "@/components/ui/DeskIcon.jsx";
import { DESKS } from "@/data/home.js";
import { STEPS } from "@/data/process.js";
import { pad2 } from "@/lib/format.js";

// 5. How it works: intro, desk tiles and the five steps (id="process" is the scroll badge target).
export default function Process() {
  return (
    <section className="lx-process" id="process">
      <div className="lx-container lx-process-grid">
        <Reveal className="lx-process-intro">
          <p className="lx-eyebrow">How it works</p>
          <h2 className="lx-h2">Five Steps, Driven By One Accountable Team</h2>
          <p className="lx-muted">
            Your Relationship Manager maps every registration and licence your business needs, shares a written proposal with government fees shown separately, handles the paperwork, and stays with you after delivery.
          </p>
          <Link to="/contact" className="lx-btn lx-btn-ghost">Start now <span aria-hidden="true">↗</span></Link>
        </Reveal>

        <div className="lx-process-visual">
          <div className="lx-desks">
            {DESKS.map((d, i) => (
              <Reveal key={d.title} className="lx-desk" delay={i * 90}>
                <DeskIcon name={d.icon} />
                <span>{d.title}</span>
              </Reveal>
            ))}
          </div>
          <Reveal className="lx-steps-panel" delay={120}>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="lx-step-n">{pad2(i + 1)}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.gets}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
