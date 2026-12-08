import { SECTORS } from "@/data/sectors.js";
import { pad2 } from "@/lib/format.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";

// Sector desks: a wall of photo cards of different heights, each with the sector's name, what
// we handle and its typical licences.
export default function Sectors() {
  return (
    <section className="lx-section lx-alt" id="sectors" aria-labelledby="sectors-title">
      <div className="lx-container">
        <SectionHead id="sectors-title" eyebrow="Industries." title="Seven *sector desks*">
          <p className="lx-muted">Requirements vary by state and city. We confirm them for your location before we start.</p>
        </SectionHead>
        <ol className="lx-sector-wall">
          {SECTORS.map((s, i) => (
            <Reveal as="li" key={s.name} className="lx-sector" i={i % 3}>
              <img src={`/images/sectors/${s.img}.webp`} alt={s.alt || s.name} width="800" height="600" loading="lazy" decoding="async" />
              <div className="lx-sector-text">
                <h3><span className="lx-sector-n">{pad2(i + 1)}.</span> {s.name}</h3>
                <p>{s.detail}</p>
                <ul className="lx-chips" aria-label="Typical licences">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
