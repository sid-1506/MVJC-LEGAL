import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon.jsx";

// Home > Services > Category (brief, section 5). `crumbs` come from shared/routes.js; the last
// one is the current page and is not a link. The matching BreadcrumbList structured data is
// written into the page's HTML by shared/seo.js.
export default function Breadcrumbs({ crumbs }) {
  if (!crumbs || crumbs.length < 2) return null;
  return (
    <nav className="lx-crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path}>
              {last ? <span aria-current="page">{c.name}</span> : <Link to={c.path}>{c.name}</Link>}
              {!last && <Icon name="chevronRight" size={14} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
