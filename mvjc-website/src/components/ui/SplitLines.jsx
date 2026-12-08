import { useEffect, useRef } from "react";

// Heading text for the masked line reveal. Each word sits in its own mask; after layout the
// words are numbered by the line they fall on, so whole lines slide up together, staggered.
// Words between asterisks (*like this*) are set in bold.
// The parent (or a <Reveal group>) supplies the "is-in" class that starts the reveal.
// Screen readers get the plain sentence: through aria-label on a heading, or a hidden copy of
// the text on any other element (a paragraph may not carry aria-label).
export default function SplitLines({ as: Tag = "h2", text, className = "", ...rest }) {
  const ref = useRef(null);
  const plain = text.replace(/\*/g, "");
  const heading = /^h[1-6]$/.test(Tag);

  let accent = false;
  const words = text.split(/\s+/).filter(Boolean).map((raw) => {
    const starts = raw.startsWith("*");
    const ends = raw.endsWith("*") && raw.length > 1;
    const isAccent = accent || starts;
    if (starts && !ends) accent = true;
    if (ends) accent = false;
    return { word: raw.replace(/\*/g, ""), isAccent };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const number = () => {
      // Read every position first, then write, so the browser lays the heading out only once.
      const wordEls = [...el.querySelectorAll(".lx-word")];
      const tops = wordEls.map((w) => w.offsetTop);
      let line = -1;
      let lastTop = null;
      wordEls.forEach((w, i) => {
        if (lastTop === null || Math.abs(tops[i] - lastTop) > 4) line += 1;
        lastTop = tops[i];
        w.style.setProperty("--l", line);
      });
    };
    number();
    document.fonts?.ready.then(number);
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(number);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <Tag ref={ref} className={className} aria-label={heading ? plain : undefined} {...rest}>
      {!heading && <span className="sr-only">{plain}</span>}
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="lx-word">
            <span className={w.isAccent ? "lx-accent" : undefined}>{w.word}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
