import { useRef } from "react";
import { SITE } from "@/config/site.js";
import { MEANING } from "@/data/home.js";
import { usePrefersReducedMotion, useScrollProgress } from "@/motion";
import Logo from "@/components/ui/Logo.jsx";

// MVJC meaning: a dark sticky scroll scene (Home and About). The section is taller than the
// screen and its stage pins with position: sticky. As the reader scrolls, one letter at a time
// comes into focus with a gold light sweep while the others dim, and its word and line show.
// At the end all four light up, a thin gold divider draws across and the closing line fades in.
// With reduced motion (or without the effect) everything is shown at once, in reading order.
const STAGES = MEANING.length + 1; // one per letter, then the finale

export default function Meaning() {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const reduce = usePrefersReducedMotion();

  useScrollProgress(ref, {
    mode: "pin",
    enabled: !reduce,
    onChange(p) {
      const stage = Math.min(STAGES - 1, Math.floor(p * STAGES * 0.999));
      const el = stageRef.current;
      if (el && el.dataset.stage !== String(stage)) el.dataset.stage = stage;
    },
  });

  return (
    <section className={`lx-meaning lx-dark ${reduce ? "is-static" : ""}`} ref={ref} data-dark data-doodle-checkpoint="shield" aria-labelledby="meaning-title">
      <div className="lx-meaning-stage" ref={stageRef} data-stage={reduce ? STAGES - 1 : 0}>
        <Logo variant="icon-gold" className="lx-watermark lx-meaning-mark" decorative loading="lazy" aria-hidden="true" />
        <div className="lx-container lx-meaning-inner">
          <p className="lx-eyebrow">Why MVJC.</p>
          <h2 className="sr-only" id="meaning-title">What MVJC stands for: {SITE.meaning}</h2>

          <ol className="lx-letters">
            {MEANING.map((m, i) => (
              <li key={m.letter} className="lx-letter" data-i={i}>
                <span className="lx-letter-glyph lx-sweep-text" data-text={m.letter} aria-hidden="true">{m.letter}</span>
                <span className="lx-letter-word lx-label">{m.word}</span>
                <span className="sr-only">: {m.text}</span>
              </li>
            ))}
          </ol>

          <div className="lx-meaning-copy" aria-hidden="true">
            {MEANING.map((m, i) => (
              <p key={m.word} className="lx-meaning-line" data-i={i}>
                <span className="lx-accent">{m.word}.</span> {m.text}
              </p>
            ))}
            <div className="lx-meaning-final" data-i={MEANING.length}>
              <span className="lx-rule" />
              <p>{SITE.meaningLine}</p>
            </div>
          </div>
          <p className="sr-only">{SITE.meaningLine}</p>
        </div>
      </div>
    </section>
  );
}
