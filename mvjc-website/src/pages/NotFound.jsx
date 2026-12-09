import { Link } from "react-router-dom";
import { CATEGORIES, categoryPath } from "@/data/catalogue.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import Icon from "@/components/ui/Icon.jsx";

// Any address that is not a page. The server and the static host answer with status 404.
export default function NotFound() {
  return (
    <PageBanner
      crumbs={[]}
      label="Page not found"
      title="This page does not exist."
      text="The link may be old or mistyped. Find a service below, or contact us."
      actions={
        <>
          <Link to="/services" className="lx-btn lx-btn-ink">
            All services <Icon name="arrowUpRight" size={18} />
          </Link>
          <Link to="/contact" className="lx-btn lx-btn-outline">Contact us</Link>
        </>
      }
    >
      <ul className="lx-chips lx-banner-chips">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <Link to={categoryPath(c.id)} className="lx-chip is-link">{c.name}</Link>
          </li>
        ))}
      </ul>
    </PageBanner>
  );
}
