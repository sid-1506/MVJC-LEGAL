import { Link, useParams } from "react-router-dom";
import { articleBySlug } from "@/data/resources.js";
import { categoryById, categoryPath, serviceBySlug } from "@/data/catalogue.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import ServiceCards from "@/components/blocks/ServiceCards.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";
import NotFound from "@/pages/NotFound.jsx";

// Article page (brief, section 6). Articles live in src/data/resources.js.
export default function Article() {
  const { slug } = useParams();
  const route = useRouteInfo();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const c = categoryById(a.category);
  const related = (a.related || []).map(serviceBySlug).filter(Boolean);

  return (
    <>
      <PageBanner crumbs={route.crumbs} label={c?.name || "Guide"} title={a.title} text={a.summary}>
        <p className="lx-article-meta">
          <time dateTime={a.date}>{new Date(`${a.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>
          {c && (
            <>
              {" · "}
              <Link to={categoryPath(c.id)}>{c.name}</Link>
            </>
          )}
        </p>
      </PageBanner>
      <section className="lx-section is-plain" aria-label="Article">
        <div className="lx-shell lx-prose">
          {a.image && <img src={a.image.src} alt={a.image.alt} className="lx-article-img" />}
          {a.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          {related.length > 0 && (
            <>
              <h2 className="lx-h2-sm">Related services</h2>
              <ServiceCards services={related} />
            </>
          )}
        </div>
      </section>
      <CtaPanel title="Need help with this?" text="Talk to our team about your business." topic={a.title} />
    </>
  );
}
