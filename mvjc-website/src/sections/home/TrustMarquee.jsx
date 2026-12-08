import { TRUST_WORDS } from "@/data/home.js";
import { Check } from "@/components/ui/Icons.jsx";

// 5. Trust words marquee: slow and steady, pauses on hover, edges fade out.
// The moving copy is decorative; screen readers get the list once.
function Row() {
  return (
    <ul className="lx-marquee-row">
      {TRUST_WORDS.map((w) => (
        <li key={w.text}>
          {w.text}
          {w.check && <Check />}
          <span className="lx-marquee-dot">·</span>
        </li>
      ))}
    </ul>
  );
}

export default function TrustMarquee() {
  return (
    <div className="lx-marquee">
      <p className="sr-only">{TRUST_WORDS.map((w) => w.text).join(", ")}.</p>
      <div className="lx-marquee-track" aria-hidden="true">
        <Row />
        <Row />
      </div>
    </div>
  );
}
