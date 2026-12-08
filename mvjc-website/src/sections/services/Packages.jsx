import { PACKAGES } from "@/config/site.js";
import { NOT_SURE } from "@shared/enquiry.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import { pad2 } from "@/lib/format.js";

// Packages and retainers (prices on request).
export default function Packages() {
  const openEnquiry = useOpenEnquiry();
  return (
    <section className="lx-section" id="packages" data-doodle-cross="right" aria-labelledby="packages-title">
      <div className="lx-container">
        <SectionHead id="packages-title" eyebrow="Packages." title="Start with a package, *stay with a retainer*">
          <p className="lx-muted">Prices on request, confirmed in your written proposal.</p>
        </SectionHead>
        <Reveal group as="ul" className="lx-packages">
          {PACKAGES.map((p, i) => (
            <li key={p.name} className="lx-card lx-box lx-fade" style={{ "--i": i % 3 }}>
              <span className="lx-srow-n">{pad2(i + 1)}.</span>
              <h3>{p.name}</h3>
              <p className="lx-muted">{p.text}</p>
              <button type="button" className="lx-link" onClick={() => openEnquiry({ need: NOT_SURE, details: `Package: ${p.name}.` })}>
                Request a quote
              </button>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
