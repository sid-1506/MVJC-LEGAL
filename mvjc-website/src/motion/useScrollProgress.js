import { useEffect, useRef } from "react";
import { clamp01, subscribe } from "./scroll-loop.js";
import { prefersReducedMotion } from "./usePrefersReducedMotion.js";

// Section progress from 0 to 1, read from the native scroll position in the shared rAF loop.
//   mode "through": 0 when the section's top reaches the bottom of the screen, 1 when its bottom
//                   leaves the top (moving text, parallax).
//   mode "exit":    0 when the section's top is at the top of the screen, 1 when it has scrolled
//                   fully out (hero parallax).
//   mode "pin":     0 when the section's top reaches the top of the screen, 1 when its bottom
//                   reaches the bottom (sticky scenes taller than the screen).
// onChange(progress, state) runs inside the loop: write transform / opacity there, not React state.
// With reduced motion the callback runs once with `still` (default 1, the final state).
export default function useScrollProgress(ref, { mode = "through", onChange, still = 1, enabled = true } = {}) {
  const progress = useRef(0);
  const handler = useRef(onChange);
  handler.current = onChange;

  useEffect(() => {
    if (!enabled || !ref.current) return;
    if (prefersReducedMotion()) {
      progress.current = still;
      handler.current?.(still, null);
      return;
    }
    let top = 0;
    let height = 1;
    let last = -1;
    return subscribe({
      measure(s) {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        top = r.top + s.y;
        height = r.height;
        last = -1;
      },
      update(s) {
        const p =
          mode === "pin"
            ? clamp01((s.y - top) / Math.max(1, height - s.vh))
            : mode === "exit"
              ? clamp01((s.y - top) / Math.max(1, height))
              : clamp01((s.y + s.vh - top) / (height + s.vh));
        if (Math.abs(p - last) < 0.0005) return;
        last = p;
        progress.current = p;
        handler.current?.(p, s);
      },
    });
  }, [ref, mode, still, enabled]);

  return progress;
}
