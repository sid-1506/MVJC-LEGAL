import { useEffect, useState } from "react";
import { useReveal } from "@/motion";

// 9. Number count-up: once, ease-out, about 1.2s, in tabular numerals.
// Non-numeric values (such as "30·15·7") render as they are.
export default function CountUp({ value, duration = 1200 }) {
  const target = typeof value === "number" ? value : null;
  const [ref, inView] = useReveal();
  const [shown, setShown] = useState(target === null ? value : 0);

  useEffect(() => {
    if (target === null || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      setShown(Math.round((1 - Math.pow(1 - p, 4)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, inView]);

  return (
    <span ref={ref} className="lx-num">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
