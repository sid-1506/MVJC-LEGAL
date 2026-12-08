import { useRef } from "react";
import { MOVING_WORDS } from "@/data/home.js";
import { useScrollProgress } from "@/motion";

// 12. Big outlined text band that moves sideways with the scroll position (not on a timer).
export default function MovingBand() {
  const ref = useRef(null);
  const rowRef = useRef(null);

  useScrollProgress(ref, {
    mode: "through",
    still: 0.5,
    onChange(p) {
      if (rowRef.current) rowRef.current.style.transform = `translate3d(${(4 - p * 34).toFixed(2)}%, 0, 0)`;
    },
  });

  const phrase = MOVING_WORDS.join(" · ");
  return (
    <div className="lx-band" ref={ref}>
      <p className="sr-only">{MOVING_WORDS.join(", ")}.</p>
      <p className="lx-band-row" ref={rowRef} aria-hidden="true">
        <span>{phrase} ·</span>
        <span>{phrase} ·</span>
        <span>{phrase}</span>
      </p>
    </div>
  );
}
