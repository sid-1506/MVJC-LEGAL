import { Link } from "react-router-dom";
import { MENU_COLUMNS, categoryById, categoryPath, menuHref } from "@/data/catalogue.js";
import { JOURNEYS, journeyPath } from "@/data/journeys.js";
import Icon from "@/components/ui/Icon.jsx";

// Services mega menu (brief, section 2): four columns with two categories each, every category
// with its main services and a "View all" link, and the four journeys along the bottom.
export default function MegaMenu({ open }) {
  return (
    <div id="lx-mega" className={`lx-mega ${open ? "is-open" : ""}`} {...(open ? {} : { inert: "" })}>
      <div className="lx-mega-in">
        <div className="lx-mega-cols">
          {MENU_COLUMNS.map((column) => (
            <div className="lx-mega-col" key={column.join()}>
              {column.map((id) => {
                const c = categoryById(id);
                return (
                  <div className="lx-mega-cat" key={id}>
                    <Link to={categoryPath(id)} className="lx-mega-title">
                      <Icon name={c.icon} size={18} /> {c.name}
                    </Link>
                    <ul>
                      {c.menu.map(([label, target]) => (
                        <li key={label}>
                          <Link to={menuHref(id, target)}>{label}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link to={categoryPath(id)} className="lx-mega-all">
                      View all <Icon name="arrowRight" size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="lx-mega-journeys">
          <p className="lx-mega-journeys-label">What do you need today?</p>
          <ul>
            {JOURNEYS.map((j) => (
              <li key={j.id}>
                <Link to={journeyPath(j.id)}>
                  <Icon name={j.icon} size={16} /> {j.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/services" className="lx-mega-every">
            All services <Icon name="arrowUpRight" size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
