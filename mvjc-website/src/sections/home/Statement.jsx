import { Link } from "react-router-dom";
import { STATS } from "@/config/site.js";
import { ABOUT_FACTS, STATEMENT } from "@/data/home.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SplitLines from "@/components/ui/SplitLines.jsx";
import ScrollWords from "@/components/ui/ScrollWords.jsx";
import CountUp from "@/components/ui/CountUp.jsx";
import Photo from "@/components/ui/Photo.jsx";
import { ArrowRight } from "@/components/ui/Icons.jsx";

// 2. About: the giant heading over a hairline, the statement in capitals that lights up word by
// word, then the figures as hairline boxes set like a chequerboard beside one dark card (a short
// summary, the link to the About page and a photograph).
export default function Statement() {
  return (
    <section className="lx-section lx-about" id="about" data-doodle-cross="left" data-doodle-checkpoint="document" aria-labelledby="about-label">
      <div className="lx-container">
        <Reveal group className="lx-head">
          <SplitLines id="about-label" className="lx-giant" text="About Us." />
          <span className="lx-head-rule lx-rule-draw" style={{ "--d": "120ms" }} aria-hidden="true" />
          <ScrollWords text={STATEMENT} className="lx-statement" />
        </Reveal>

        <Reveal group className="lx-figures">
          <ul className="lx-figure-list" aria-label="MVJC in numbers">
            {STATS.map((s, i) => (
              <li key={s.label} className="lx-figure lx-box lx-fade" style={{ "--i": i }}>
                <p className="lx-figure-n"><CountUp value={s.value} /></p>
                <p className="lx-figure-cap">
                  <strong>{s.label}</strong>
                  {s.detail}
                </p>
              </li>
            ))}
          </ul>

          <div className="lx-figure-card lx-dark lx-fade" style={{ "--i": 4 }}>
            <div className="lx-figure-card-text">
              <p className="lx-label">One Team</p>
              <ul className="lx-figure-facts">
                {ABOUT_FACTS.map((f) => (
                  <li key={f.text}><strong>{f.value}</strong> {f.text}</li>
                ))}
              </ul>
              <Link to="/about" className="lx-link">
                More about MVJC <ArrowRight />
              </Link>
            </div>
            <Photo name="gavel" className="lx-figure-photo" sizes="(min-width: 1024px) 22vw, (min-width: 600px) 50vw, 100vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
