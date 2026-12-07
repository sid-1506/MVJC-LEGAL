import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion.js";

// Big statement whose words darken one by one as the reader scrolls,
// like the "At LexCore, we deliver..." paragraph in the reference.
export default function StatementReveal({ text, className = "" }) {
  const ref = useRef(null);
  const words = text.split(" ");
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (reduce) {
      setLit(words.length);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - r.top) / (start - end + r.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setLit(Math.round(clamped * words.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [words.length]);

  return (
    <p ref={ref} className={`lx-statement-text ${className}`}>
      {words.map((w, i) => (
        <span key={i} className={i < lit ? "is-lit" : ""}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
