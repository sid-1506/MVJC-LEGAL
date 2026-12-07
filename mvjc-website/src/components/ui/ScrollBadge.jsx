// Rotating circular badge (scrolls to the next section), as in the reference design.
// The phrase is stretched to exactly the circle's circumference (2 x pi x 44), and ends with a
// non-breaking space so the join between the end and the start matches every other gap.
const RING_TEXT = "MVJC • REGISTER • LICENSE • GROW •\u00A0";
const CIRCUMFERENCE = (2 * Math.PI * 44).toFixed(2);
export default function ScrollBadge({ target = "#process" }) {
  const go = (e) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <a href={target} className="lx-badge" onClick={go} aria-label="Scroll down">
      <svg viewBox="0 0 120 120" className="lx-badge-ring" aria-hidden="true">
        <defs>
          <path id="lx-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text>
          <textPath href="#lx-circle" startOffset="0" textLength={CIRCUMFERENCE} lengthAdjust="spacing">{RING_TEXT}</textPath>
        </text>
      </svg>
      <span className="lx-badge-core" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26">
          <path d="M12 3v17M6 14l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
