import { PILLARS, PROFESSIONALS } from "@/data/home.js";
import { pad2 } from "@/lib/format.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import Doodle from "@/components/ui/Doodle.jsx";

// "Our Pillars.": four hairline boxes, stepped up and down on wide screens, then the
// professional support strip as one dark card.
// Service level only: no named profiles and no advertising of individual advocates.
export default function Pillars({ cross = "right" }) {
  return (
    <section className="lx-section lx-pillars-sec" data-doodle-cross={cross} data-doodle-checkpoint="handshake" aria-labelledby="pillars-title">
      <div className="lx-container">
        <SectionHead id="pillars-title" eyebrow="Our Pillars." title="The advantages that *hold up* every engagement" />
        <Reveal group as="ul" className="lx-pillars">
          {PILLARS.map((p, i) => (
            <li key={p.title} className="lx-pillar lx-box lx-redraw lx-fade" style={{ "--i": i }}>
              <span className="lx-label lx-num" aria-hidden="true">{pad2(i + 1)}</span>
              <Doodle name="column" size={40} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </Reveal>

        <Reveal group className="lx-support lx-dark" role="group" aria-labelledby="support-title">
          <div className="lx-support-head">
            <p className="lx-label lx-fade">Professional support</p>
            <h3 className="lx-support-title lx-fade" id="support-title" style={{ "--i": 1 }}>
              CA · CS · Legal professional support, <span className="lx-accent">all under one roof</span>
            </h3>
          </div>
          <ul className="lx-support-cards">
            {PROFESSIONALS.map((p, i) => (
              <li key={p.title} className="lx-support-card lx-redraw lx-fade" style={{ "--i": i + 2 }}>
                <Doodle name={p.icon} size={40} />
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
