import { Link } from "react-router-dom";
import { WHO_HEAD } from "@/data/home.js";
import { AUDIENCES } from "@/data/audiences.js";
import { serviceBySlug } from "@/data/catalogue.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";

// Who We Serve (brief, section 6): each client type with the services most relevant to it.
export default function WhoWeServe() {
  const route = useRouteInfo();
  return (
    <>
      <PageBanner crumbs={route.crumbs} label={WHO_HEAD.label} title={WHO_HEAD.title} text="The registrations, licences and compliance work most relevant to each kind of business. Choose yours to see where to start.">
        <ul className="lx-chips lx-banner-chips">
          {AUDIENCES.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} className="lx-chip is-link">{a.name}</a>
            </li>
          ))}
        </ul>
      </PageBanner>

      <Section tone="plain" labelledBy="who-list">
        <h2 id="who-list" className="sr-only">Client types</h2>
        <Reveal group className="lx-audiences">
          {AUDIENCES.map((a, i) => (
            <article key={a.id} id={a.id} className="lx-card lx-audience lx-fade" style={{ "--i": i % 2 }} aria-labelledby={`${a.id}-t`}>
              <span className="lx-card-icon"><Icon name={a.icon} size={24} /></span>
              <h3 id={`${a.id}-t`} className="lx-h3">{a.name}</h3>
              <p>{a.text}</p>
              <ul className="lx-chips">
                {a.services.map(serviceBySlug).filter(Boolean).map((s) => (
                  <li key={s.slug}>
                    <Link to={s.path} className="lx-chip is-link">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </Section>

      <CtaPanel title="Don't see your business here?" text="Tell us what you do. We will list the registrations and licences that apply." />
    </>
  );
}
