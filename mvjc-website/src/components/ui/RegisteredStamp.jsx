import { useId } from "react";

// Rubber stamp in the brand's ink: a double ring with "MVJC LEGAL CONSULTANCY" around it, the
// logo's shield-and-pillar mark in the centre and a band with the message, e.g.
// <RegisteredStamp text="BUSINESS REGISTERED ✓" size={160} />.
//
// landed:  true  = drop onto the page now (lands with a spring, a small ink splash, one gold sweep)
//          false = wait above the page, invisible
//          unset = shown at rest, unless a parent with [data-doodle-stamp] is still waiting for
//                  the scroll line to reach it (see components/layout/ScrollDoodle.jsx)
// tone:    "ink" (burgundy, for cream paper) or "gold" (for dark sections)
// The slightly worn look comes from an SVG mask of small specks, not a filter.

// The mark's geometry is the logo's own (brand/mvjc-legal-consultancy-logo), in a 200 x 240 box.
const SHIELD = "M100 16 C122 30 150 34 178 28 L178 118 C178 168 146 204 100 226 C54 204 22 168 22 118 L22 28 C50 34 78 30 100 16 Z";

// Fixed specks and scratches for the worn-ink mask: [cx, cy, r].
const SPECKS = [
  [38, 52, 1.6], [61, 30, 1.1], [150, 36, 1.8], [171, 70, 1.2], [26, 96, 1.3], [182, 118, 1.7], [44, 150, 1.4],
  [80, 176, 1.1], [128, 182, 1.9], [160, 156, 1.2], [100, 22, 1.2], [112, 60, 1], [86, 84, 1.3], [134, 92, 0.9],
  [70, 122, 1.1], [152, 128, 1.4], [96, 150, 1], [118, 166, 1.2], [56, 78, 0.9], [142, 58, 1.1], [24, 128, 1],
  [176, 96, 0.9], [66, 164, 1.3], [108, 190, 1], [90, 40, 0.8], [124, 34, 1], [162, 180, 0.9], [34, 172, 1],
];
const SCRATCHES = ["M30 70l22 -9", "M148 170l24 -11", "M70 28l18 -5", "M122 118l26 -6", "M40 118l30 -4", "M96 176l20 -6"];

export default function RegisteredStamp({ text = "BUSINESS REGISTERED ✓", size = 160, tone = "ink", landed, className = "" }) {
  const id = useId().replace(/:/g, "");
  const hasCheck = /✓\s*$/.test(text);
  const label = text.replace(/\s*✓\s*$/, "").trim();

  // Band lettering: sized so the longest message fits, then centred with its tick.
  const fontSize = label.length > 16 ? 13.5 : 15.5;
  const textWidth = Math.min(150, label.length * fontSize * 0.74);
  const checkWidth = hasCheck ? 19 : 0;
  const startX = 100 - (textWidth + checkWidth) / 2;

  return (
    <span
      className={`lx-stamp lx-stamp-${tone} ${className}`}
      style={{ width: size, height: size }}
      data-landed={landed === undefined ? undefined : String(landed)}
      role="img"
      aria-label={`Stamp: ${label}`}
    >
      <svg className="lx-stamp-splash" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <circle cx="12" cy="150" r="3.2" />
        <circle cx="4" cy="132" r="1.6" />
        <circle cx="190" cy="46" r="2.6" />
        <circle cx="197" cy="66" r="1.4" />
        <circle cx="170" cy="190" r="2" />
        <circle cx="30" cy="14" r="1.8" />
      </svg>
      <svg className="lx-stamp-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <defs>
          <path id={`${id}-arc`} d="M100,100 m-73,0 a73,73 0 1,1 146,0 a73,73 0 1,1 -146,0" />
          {/* Worn ink: white shows, black specks and the band area are cut away. */}
          <mask id={`${id}-worn`} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
            <rect width="200" height="200" fill="#fff" />
            <rect x="0" y="103" width="200" height="34" fill="#000" />
            <g fill="#000">
              {SPECKS.map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} />
              ))}
            </g>
            <g stroke="#000" strokeWidth="1.1" strokeLinecap="round">
              {SCRATCHES.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </mask>
          <mask id={`${id}-band`} maskUnits="userSpaceOnUse" x="0" y="100" width="200" height="40">
            <rect x="0" y="100" width="200" height="40" fill="#fff" />
            <g fill="#000">
              <circle cx="22" cy="112" r="1.1" />
              <circle cx="64" cy="130" r="1" />
              <circle cx="118" cy="109" r="0.9" />
              <circle cx="156" cy="131" r="1.2" />
              <circle cx="184" cy="114" r="1" />
            </g>
            <path d="M84 126l16 -4M140 116l14 -3" stroke="#000" strokeWidth="0.9" strokeLinecap="round" />
          </mask>
          <clipPath id={`${id}-clip`}>
            <rect x="3" y="105" width="194" height="30" />
          </clipPath>
          <linearGradient id={`${id}-shine`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f4dcaa" stopOpacity="0" />
            <stop offset="0.5" stopColor="#f4dcaa" stopOpacity="0.95" />
            <stop offset="1" stopColor="#f4dcaa" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g mask={`url(#${id}-worn)`} fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="94" strokeWidth="3.4" />
          <circle cx="100" cy="100" r="86.5" strokeWidth="1.3" />
          <circle cx="100" cy="100" r="59" strokeWidth="1.3" />
          <text className="lx-stamp-ring" fill="currentColor" stroke="none">
            <textPath href={`#${id}-arc`} startOffset="0" textLength="454" lengthAdjust="spacing">
              MVJC LEGAL CONSULTANCY · MVJC LEGAL CONSULTANCY ·{" "}
            </textPath>
          </text>
          {/* Shield with pillar */}
          <g transform="translate(64.5 43) scale(0.355)" stroke="none" fill="currentColor">
            <path d={SHIELD} fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" />
            <g transform="translate(100 122) scale(1.12) translate(-100 -122)">
              <path d="M100 56 L144 76 L56 76 Z" />
              <rect x="58" y="81" width="84" height="8" />
              <path d="M66 93 H134 C134 99 129 101 125 101 H75 C71 101 66 99 66 93 Z" />
              <rect x="74" y="106" width="10" height="56" />
              <rect x="95" y="106" width="10" height="56" />
              <rect x="116" y="106" width="10" height="56" />
              <rect x="68" y="167" width="64" height="7" />
              <rect x="60" y="178" width="80" height="7" />
            </g>
          </g>
        </g>

        {/* Message band */}
        <g mask={`url(#${id}-band)`}>
          <rect x="3" y="105" width="194" height="30" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <text className="lx-stamp-band" x={startX} y="125.4" fontSize={fontSize} textLength={textWidth} lengthAdjust="spacingAndGlyphs" fill="currentColor">
            {label}
          </text>
          {hasCheck && (
            <path
              d={`M${startX + textWidth + 6} 120.5l4 4.4l8 -9.6`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>
        {/* One gold light sweep across the band */}
        <g clipPath={`url(#${id}-clip)`}>
          <rect className="lx-stamp-shine" x="-70" y="100" width="70" height="40" fill={`url(#${id}-shine)`} transform="skewX(-18)" />
        </g>
      </svg>
    </span>
  );
}
