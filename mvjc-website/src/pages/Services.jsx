import { Link } from "react-router-dom";
import { CATEGORIES, categoryPath, servicesIn } from "@/data/catalogue.js";
import { JOURNEYS, journeyPath } from "@/data/journeys.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";
import { EXPERTISE_HEAD } from "@/data/home.js";

// All services: the four journeys, then every category with every service it contains.
export default function Services() {
  const route = useRouteInfo();
  return (
    <>
      <PageBanner crumbs={route.crumbs} label="Services" title={EXPERTISE_HEAD.title} text={EXPERTISE_HEAD.intro}>
        <ul className="lx-chips lx-banner-chips">
          {JOURNEYS.map((j) => (
            <li key={j.id}>
              <Link to={journeyPath(j.id)} className="lx-chip is-link">
                <Icon name={j.icon} size={16} /> {j.name}
              </Link>
            </li>
          ))}
        </ul>
      </PageBanner>

      <Section tone="plain" labelledBy="all-services">
        <h2 id="all-services" className="sr-only">All service categories</h2>
        <Reveal group className="lx-directory">
          {CATEGORIES.map((c, i) => {
            const services = servicesIn(c.id);
            return (
              <article key={c.id} className="lx-card lx-dir-card lx-fade" style={{ "--i": i % 2 }} aria-labelledby={`dir-${c.id}`}>
                <div className="lx-dir-head">
                  <span className="lx-card-icon"><Icon name={c.icon} size={22} /></span>
                  <div>
                    <h3 id={`dir-${c.id}`} className="lx-h3">
                      <Link to={categoryPath(c.id)}>{c.name}</Link>
                    </h3>
                    <p>{c.description}</p>
                  </div>
                </div>
                <ul className="lx-dir-list">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={s.path}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
                <Link to={categoryPath(c.id)} className="lx-more-link">
                  View {c.name} ({services.length}) <Icon name="arrowRight" size={16} />
                </Link>
              </article>
            );
          })}
        </Reveal>
      </Section>

      <CtaPanel title="Not sure which service you need?" text="Tell us about your business. We will list what applies and send a written quote before any work starts." />
    </>
  );
}
