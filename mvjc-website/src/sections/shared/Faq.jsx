import { useId, useState } from "react";
import { FAQ, TIMELINE_NOTE } from "@/data/faq.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";

// FAQ: a smooth accordion with general answers. One answer open at a time.
export default function Faq({ alt = false }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <section className={`lx-section lx-faq-sec ${alt ? "lx-alt" : ""}`} id="faq" aria-labelledby="faq-title">
      <div className="lx-container">
        <SectionHead id="faq-title" eyebrow="Questions." title="Answers, in *plain words*">
          <p className="lx-muted">General guidance only. {TIMELINE_NOTE} For your own case, talk to us.</p>
        </SectionHead>
        <Reveal group as="ul" className="lx-faq">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className={`lx-faq-item lx-fade ${isOpen ? "is-open" : ""}`} style={{ "--i": Math.min(i, 5) }}>
                <h3>
                  <button type="button" id={`${base}-b${i}`} aria-expanded={isOpen} aria-controls={`${base}-p${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{item.q}</span>
                    <span className="lx-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} className="lx-faq-panel" {...(isOpen ? {} : { inert: "" })}>
                  <div>
                    <p>
                      {item.a}
                      {item.timeline && <> <em>{TIMELINE_NOTE}</em></>}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
