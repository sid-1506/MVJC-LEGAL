import { useEffect, useRef, useState } from "react";
import { WARNING_QUESTIONS } from "@/data/home.js";
import { usePrefersReducedMotion } from "@/motion";
import { useAppState } from "@/lib/app-state.js";
import { pad2 } from "@/lib/format.js";

// Rotating question in the hero, set in a hairline box like the figure boxes further down the
// page: a small label and a count on top, the question typed out in capitals, a short factual
// consequence under it, and a row of ticks that shows which question is up.
// Screen readers get the whole sentence at once from a hidden live region, never letter by letter.
// It pauses while the hero is off screen, the tab is hidden, or the pointer or focus is on it.
// With reduced motion it shows the first question and does not rotate.
const TYPE_MS = 34;
const HOLD_MS = 2800;
const OUT_MS = 230;

const longest = (key) => WARNING_QUESTIONS.reduce((a, q) => (q[key].length > a.length ? q[key] : a), "");
const LONGEST_QUESTION = longest("question");
const LONGEST_CHIP = longest("chip");

export default function WarningQuestion({ className = "", style }) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(WARNING_QUESTIONS[0].question.length);
  const [leaving, setLeaving] = useState(false);
  const [inView, setInView] = useState(false);
  const { ready } = useAppState(); // not while the loading screen is still up
  const active = inView && ready;
  const paused = useRef(false);
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const item = WARNING_QUESTIONS[index];

  // Only run while the hero is on screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const question = WARNING_QUESTIONS[index].question;
    if (reduce || !active) {
      setTyped(question.length);
      return;
    }
    let i = 0;
    let hold = 0;
    let out = 0;
    setTyped(0);
    const type = setInterval(() => {
      if (document.hidden || paused.current) return;
      i += 1;
      setTyped(i);
      if (i < question.length) return;
      clearInterval(type);
      hold = setTimeout(function wait() {
        if (document.hidden || paused.current) {
          hold = setTimeout(wait, 600);
          return;
        }
        setLeaving(true);
        out = setTimeout(() => {
          setLeaving(false);
          setIndex((n) => (n + 1) % WARNING_QUESTIONS.length);
        }, OUT_MS);
      }, HOLD_MS);
    }, TYPE_MS);
    return () => {
      clearInterval(type);
      clearTimeout(hold);
      clearTimeout(out);
    };
  }, [index, reduce, active]);

  const pause = (value) => () => {
    paused.current = value;
  };

  return (
    <div
      className={`lx-warn ${className}`}
      style={style}
      ref={ref}
      onMouseEnter={pause(true)}
      onMouseLeave={pause(false)}
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {item.question} {item.chip}.
      </p>
      <div className="lx-warn-head" aria-hidden="true">
        <span className="lx-label">Ask yourself</span>
        <span className="lx-label lx-num">{pad2(index + 1)} / {pad2(WARNING_QUESTIONS.length)}</span>
      </div>
      <div className={`lx-warn-view ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
        <p className="lx-warn-q">
          <span className="lx-warn-sizer">{LONGEST_QUESTION}</span>
          <span className="lx-warn-text">
            {item.question.slice(0, typed)}
            <i className={`lx-caret ${typed < item.question.length ? "is-on" : ""}`} />
          </span>
        </p>
        <p className="lx-warn-chip">
          <span className="lx-warn-sizer">{LONGEST_CHIP}</span>
          <span className="lx-warn-chip-in" key={index}>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="M8 2.2l6.2 11H1.8zM8 6.6v3.2M8 11.7v.1" />
            </svg>
            {item.chip}
          </span>
        </p>
      </div>
      <div className="lx-warn-ticks" aria-hidden="true">
        {WARNING_QUESTIONS.map((q, i) => (
          <span key={q.question} className={i === index ? "is-on" : undefined} />
        ))}
      </div>
    </div>
  );
}
