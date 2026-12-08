import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// True when the visitor has asked their device to reduce motion (for use outside React).
export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia(QUERY).matches;

// The same check as a hook; updates if the setting changes while the page is open.
export default function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}
