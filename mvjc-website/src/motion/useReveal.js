import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./usePrefersReducedMotion.js";

// One IntersectionObserver for every reveal on the page. An element counts as "in" once about
// 15% of it is visible, or, for elements taller than the screen, once it reaches 15% up the viewport.
const callbacks = new WeakMap();
let observer = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const vh = entry.rootBounds?.height || window.innerHeight;
        if (entry.intersectionRatio >= 0.15 || entry.intersectionRect.height >= vh * 0.15) {
          callbacks.get(entry.target)?.();
        }
      });
    },
    { threshold: [0, 0.05, 0.15, 0.3] }
  );
  return observer;
}

// const [ref, inView] = useReveal(); runs once, then stops observing.
export default function useReveal() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = getObserver();
    callbacks.set(el, () => {
      setInView(true);
      io.unobserve(el);
      callbacks.delete(el);
    });
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, []);

  return [ref, inView];
}
