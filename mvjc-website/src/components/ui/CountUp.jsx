import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion.js";

// Counts a number up once when it scrolls into view. Non-numeric values render as-is.
export default function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null);
  const target = typeof value === "number" ? value : null;
  const [shown, setShown] = useState(target === null ? value : 0);

  useEffect(() => {
    if (target === null) return;
    const reduce = prefersReducedMotion();
    if (reduce || !("IntersectionObserver" in window)) {
      setShown(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(Math.round(eased * target));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return <span ref={ref}>{shown}</span>;
}
