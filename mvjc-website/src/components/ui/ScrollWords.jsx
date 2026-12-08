import { useMemo, useRef } from "react";
import { useScrollProgress } from "@/motion";

// Big statement whose words go from faded to full ink, one by one, as the reader scrolls.
// Browsers with CSS scroll-driven animations do it in CSS (animation-timeline: view(), see
// .lx-words in sections/home/statement.css); the others use the shared scroll loop below.
// Only opacity changes. Words between asterisks are set in bold.
const NATIVE = typeof CSS !== "undefined" && CSS.supports?.("animation-timeline: view()") && CSS.supports?.("animation-range-start: cover 10%");
const START = 0.2; // share of the scroll through the viewport where the first word lights up
const END = 0.58; // and where the last one has

export default function ScrollWords({ text, className = "" }) {
  const ref = useRef(null);
  const lit = useRef(0);

  const words = useMemo(() => {
    let accent = false;
    return text.split(/\s+/).filter(Boolean).map((raw) => {
      const starts = raw.startsWith("*");
      const ends = raw.endsWith("*") && raw.length > 1;
      const isAccent = accent || starts;
      if (starts && !ends) accent = true;
      if (ends) accent = false;
      return { word: raw.replace(/\*/g, ""), isAccent };
    });
  }, [text]);

  useScrollProgress(ref, {
    mode: "through",
    enabled: !NATIVE,
    onChange(p) {
      const spans = ref.current?.children;
      if (!spans) return;
      const count = Math.round(Math.min(1, Math.max(0, (p - START) / (END - START))) * spans.length);
      const from = Math.min(count, lit.current);
      const to = Math.max(count, lit.current);
      for (let i = from; i < to; i++) spans[i].classList.toggle("is-lit", i < count);
      lit.current = count;
    },
  });

  return (
    <p ref={ref} className={`lx-words ${NATIVE ? "is-native" : ""} ${className}`}>
      {words.map((w, i) => (
        <span key={i} className={w.isAccent ? "lx-accent" : undefined} style={{ "--p": (i / words.length).toFixed(4) }}>
          {w.word}{" "}
        </span>
      ))}
    </p>
  );
}
