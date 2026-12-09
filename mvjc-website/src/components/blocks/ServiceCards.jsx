import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon.jsx";

// A grid of links to service pages: name, optional note, arrow.
export default function ServiceCards({ services, className = "" }) {
  if (!services?.length) return null;
  return (
    <ul className={`lx-svc-grid ${className}`}>
      {services.map((s) => (
        <li key={s.slug}>
          <Link to={s.path} className="lx-svc-card">
            <span className="lx-svc-name">{s.title}</span>
            {s.note && <span className="lx-svc-note">{s.note}</span>}
            <Icon name="arrowUpRight" size={18} className="lx-svc-arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
