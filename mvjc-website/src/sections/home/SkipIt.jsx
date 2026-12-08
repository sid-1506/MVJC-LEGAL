import { serviceById } from "@/config/site.js";
import { RISKS } from "@/data/home.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import Doodle from "@/components/ui/Doodle.jsx";

// "What happens if you skip it?" Four hairline boxes with general consequences and a next step each.
export default function SkipIt() {
  const openEnquiry = useOpenEnquiry();
  return (
    <section className="lx-section lx-skip-sec" data-doodle-cross="right" aria-labelledby="skip-title">
      <div className="lx-container">
        <SectionHead id="skip-title" eyebrow="Why It Matters." title="What happens if you *skip it?*">
          <p className="lx-muted">Most problems start small: a name left unprotected, a return filed late. Here is what each one can lead to.</p>
        </SectionHead>
        <Reveal group as="ul" className="lx-risks">
          {RISKS.map((r, i) => (
            <li key={r.id} className="lx-risk-card lx-box lx-redraw lx-fade" style={{ "--i": i }}>
              <Doodle name={r.icon} size={40} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <button type="button" className="lx-link" onClick={() => openEnquiry({ need: serviceById(r.service).title })}>
                {r.cta}
              </button>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
