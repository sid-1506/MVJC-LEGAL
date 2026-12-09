import { Link } from "react-router-dom";
import { CONSULTATION_LINK } from "@/config/navigation.js";
import { serviceBySlug } from "@/data/catalogue.js";
import { JOURNEYS, journeyById, journeyPath } from "@/data/journeys.js";
import { whatsappAbout } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";

// Journey page (brief, sections 3.3 and 5): the steps in order, each linked to its service page,
// and the package where one exists (its price stays hidden until the firm sets it).
export default function Journey({ id }) {
  const j = journeyById(id);
  const route = useRouteInfo();
  const others = JOURNEYS.filter((x) => x.id !== j.id);

  return (
    <>
      <PageBanner
        crumbs={route.crumbs}
        label="Your business journey"
        title={j.name}
        text={j.line}
        actions={
          <>
            <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-ink">
              {CONSULTATION_LINK.label} <Icon name="arrowUpRight" size={18} />
            </Link>
            <a href={whatsappAbout(j.name)} className="lx-btn lx-btn-outline" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
          </>
        }
        aside={
          <div className="lx-card lx-glance">
            <span className="lx-card-icon"><Icon name={j.icon} size={24} /></span>
            <dl>
              <div>
                <dt>What it covers</dt>
                <dd>{j.bundles}</dd>
              </div>
            </dl>
          </div>
        }
      />

      <Section tone="plain" labelledBy="journey-steps">
        <SectionHeader id="journey-steps" label="Step by step" title="The path, in order" />
        <Reveal as="ol" group className="lx-path">
          {j.steps.map((step, i) => {
            const services = (step.services || []).map(serviceBySlug).filter(Boolean);
            return (
              <li key={step.label} className="lx-card lx-path-step lx-fade" style={{ "--i": i }}>
                <span className="lx-step-num">{pad2(i + 1)}</span>
                <div>
                  <h3 className="lx-h3">{step.href ? <Link to={step.href}>{step.label}</Link> : step.label}</h3>
                  {services.length > 0 && (
                    <ul className="lx-chips">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link to={s.path} className="lx-chip is-link">{s.title}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </Reveal>

        {j.package && (
          <aside className="lx-card is-ink lx-package" aria-labelledby="journey-package">
            <p className="lx-pill is-dark">Package</p>
            <h2 id="journey-package" className="lx-h3">{j.package.name}</h2>
            <p>{j.package.text}</p>
            <p className="lx-package-price">{j.package.priceFrom ? `Starting from ${j.package.priceFrom}` : "Get a quote"}</p>
          </aside>
        )}
      </Section>

      <Section tone="plain" labelledBy="journey-others">
        <SectionHeader id="journey-others" label="Other journeys" title="Somewhere else on the road?" />
        <ul className="lx-journeys is-three">
          {others.map((o) => (
            <li key={o.id}>
              <Link to={journeyPath(o.id)} className="lx-card lx-journey">
                <span className="lx-card-icon"><Icon name={o.icon} size={24} /></span>
                <h3 className="lx-h3">{o.name}</h3>
                <p>{o.line}</p>
                <span className="lx-round is-ink" aria-hidden="true"><Icon name="arrowUpRight" size={20} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaPanel id="journey-cta" title={`Start: ${j.name}`} text="Tell us where you are. We will list the steps that apply to you and send a written quote." topic={j.name}>
        <EnquiryForm title="Send an enquiry" />
      </CtaPanel>
    </>
  );
}
