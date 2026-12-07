import Reveal from "@/components/ui/Reveal.jsx";
import CountUp from "@/components/ui/CountUp.jsx";
import { STATS } from "@/data/home.js";

// 3. Stats: four facts from the brief, counted up on view.
export default function Stats() {
  return (
    <section className="lx-stats-wrap">
      <div className="lx-container lx-stats">
        {STATS.map((s, i) => (
          <Reveal key={s.label} className="lx-stat" delay={i * 80}>
            <span className="lx-stat-num"><CountUp value={s.value} /></span>
            <span className="lx-stat-label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
