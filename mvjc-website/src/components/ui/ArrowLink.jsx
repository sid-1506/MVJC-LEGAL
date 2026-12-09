import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon.jsx";

// The round ↗ button of the reference layout. `label` is read out by screen readers.
export default function ArrowLink({ to, label, tone = "ink", className = "" }) {
  return (
    <Link to={to} className={`lx-round is-${tone} ${className}`} aria-label={label}>
      <Icon name="arrowUpRight" size={20} />
    </Link>
  );
}

// A black pill button with its round arrow right beside it, as in the reference ("Contact Us ↗").
// Both open the same page; the arrow is hidden from screen readers and the tab order so the link
// is announced and reached once.
export function PairLink({ to, children, className = "" }) {
  return (
    <span className={`lx-pair ${className}`}>
      <Link to={to} className="lx-btn">{children}</Link>
      <Link to={to} className="lx-round" aria-hidden="true" tabIndex={-1}>
        <Icon name="arrowUpRight" size={20} />
      </Link>
    </span>
  );
}
