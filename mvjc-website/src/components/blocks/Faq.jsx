import { Link } from "react-router-dom";
import { serviceBySlug } from "@/data/catalogue.js";
import Icon from "@/components/ui/Icon.jsx";

// Questions and answers as an accordion (native <details>, so it works with the keyboard and
// without scripts). Items: { q, a, services?: [slugs] }; with `links` each answer lists its services.
export default function Faq({ items, links = false }) {
  if (!items?.length) return null;
  return (
    <div className="lx-faq">
      {items.map((item) => (
        <details key={item.q} className="lx-faq-item">
          <summary>
            <span>{item.q}</span>
            <Icon name="chevronDown" size={20} />
          </summary>
          <div className="lx-faq-a">
            <p>{item.a}</p>
            {links && item.services?.length > 0 && (
              <ul className="lx-chips">
                {item.services.map(serviceBySlug).filter(Boolean).map((s) => (
                  <li key={s.slug}>
                    <Link className="lx-chip is-link" to={s.path}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
