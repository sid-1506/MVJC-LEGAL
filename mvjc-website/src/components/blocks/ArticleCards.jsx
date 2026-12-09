import { Link } from "react-router-dom";
import { categoryById } from "@/data/catalogue.js";
import { articlePath } from "@/data/resources.js";
import Icon from "@/components/ui/Icon.jsx";

const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// Article cards: category, title, summary, date.
export default function ArticleCards({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="lx-articles">
      {items.map((a) => (
        <li key={a.slug}>
          <Link to={articlePath(a.slug)} className="lx-card lx-article-card">
            {a.image && <img src={a.image.src} alt={a.image.alt} loading="lazy" decoding="async" />}
            <span className="lx-pill">{categoryById(a.category)?.name || "Guide"}</span>
            <h3 className="lx-h3">{a.title}</h3>
            <p>{a.summary}</p>
            <span className="lx-article-date">
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <Icon name="arrowUpRight" size={18} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
