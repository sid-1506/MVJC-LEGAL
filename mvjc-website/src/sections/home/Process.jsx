import { STEPS } from "@/data/process.js";
import { pad2 } from "@/lib/format.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import SectionHead from "@/components/ui/SectionHead.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";
import { Arrow } from "@/components/ui/Icons.jsx";

// Process journey: the heading across the top, then the five steps as rows on a dashed rail.
// The global scroll line leaves the margin here and travels down the rail
// (data-doodle-cross="rail", data-doodle-via), so each step lights up as the pen reaches it, and
// the last stop is a small "REGISTERED" stamp landing. Without the effect, or with reduced
// motion, every step is simply shown.
export default function Process() {
  const openEnquiry = useOpenEnquiry();
  return (
    <section className="lx-section lx-process" id="process" data-doodle-cross="rail" data-doodle-checkpoint="certificate" data-doodle-offset="58" data-doodle-mobile aria-labelledby="process-title">
      <div className="lx-container">
        <SectionHead id="process-title" eyebrow="How It Works." title="Five steps, driven by *one accountable team*">
          <p className="lx-muted">
            Your Relationship Manager maps every registration and licence your business needs, shares a written proposal with government fees shown separately, handles the paperwork, and stays with you after delivery.
          </p>
          <button type="button" className="lx-btn lx-btn-outline" onClick={() => openEnquiry()}>
            Start now <Arrow />
          </button>
        </SectionHead>

        <ol className="lx-journey">
          {STEPS.map((s, i) => (
            <li key={s.title} className="lx-journey-step" data-doodle-step>
              <span className="lx-journey-node" data-doodle-via aria-hidden="true">{pad2(i + 1)}</span>
              <div className="lx-journey-body">
                <h3><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <div>
                  <p>{s.text}</p>
                  <p className="lx-journey-gets"><span className="lx-label">You get</span> {s.gets}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="lx-journey-step lx-journey-end" data-doodle-step data-doodle-stamp>
            <span className="lx-journey-node lx-journey-node-end" data-doodle-via aria-hidden="true" />
            <div className="lx-journey-body">
              <RegisteredStamp text="REGISTERED ✓" size={112} />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
