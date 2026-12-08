import { PROMISES, STORY } from "@/data/about.js";
import { pad2 } from "@/lib/format.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";

// Brand story: who MVJC is and how it works as numbered rows, then four working promises as hairline boxes.
export default function Story() {
  return (
    <section className="lx-section lx-story" data-doodle-cross="left" aria-labelledby="story-title">
      <div className="lx-container">
        <SectionHead id="story-title" eyebrow="Our Story." title="A consultancy built around *one accountable team*">
          <p className="lx-muted">MVJC Consultancy &amp; Legals Pvt Ltd is a business setup, licensing and compliance consultancy. It is not a law firm.</p>
        </SectionHead>
        <ol className="lx-story-list">
          {STORY.map((s, i) => (
            <Reveal as="li" key={s.title} i={i}>
              <span className="lx-srow-n">{pad2(i + 1)}.</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal group as="ul" className="lx-promises">
          {PROMISES.map((p, i) => (
            <li key={p.title} className="lx-box lx-fade" style={{ "--i": i }}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
