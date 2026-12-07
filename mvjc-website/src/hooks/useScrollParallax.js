import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion.js";

// Writes scroll-linked CSS variables onto an element (off for reduced motion).
// `vars` maps a variable name to a function of scrollY, e.g. { "--lx-py": (y) => `${y * -0.06}px` }.
export default function useScrollParallax(ref, vars, maxScroll = 900) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, maxScroll);
      for (const [name, fn] of Object.entries(vars)) ref.current?.style.setProperty(name, fn(y));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, vars, maxScroll]); // pass `vars` as a module-level constant so this runs once
}
