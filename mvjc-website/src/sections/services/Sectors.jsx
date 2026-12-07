import Reveal from "@/components/ui/Reveal.jsx";
import SectorDesks from "@/sections/services/SectorDesks.jsx";
import { SECTORS } from "@/data/sectors.js";

// Sector desks: numbered rows with a hover photo (desktop) or an accordion (touch).
export default function Sectors() {
  return (
    <section className="lx-section lx-alt" id="sectors">
      <div className="lx-container">
        <Reveal>
          <p className="lx-eyebrow">Industries</p>
          <h2 className="lx-h2">Sector Desks</h2>
          <p className="lx-muted">Requirements vary by state and city. We confirm them for your location before we start.</p>
        </Reveal>
        <Reveal delay={80}>
          <SectorDesks items={SECTORS} />
        </Reveal>
      </div>
    </section>
  );
}
