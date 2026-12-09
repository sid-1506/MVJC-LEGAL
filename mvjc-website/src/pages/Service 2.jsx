import { Link, useParams } from "react-router-dom";
import { CONSULTATION_LINK } from "@/config/navigation.js";
import { FEES_NOTE, FOOTER_DISCLAIMER } from "@/config/site.js";
import { categoryById, categoryPath, serviceBySlug, servicesIn } from "@/data/catalogue.js";
import { contentFor } from "@/data/service-content.js";
import { whatsappAbout } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import Icon from "@/components/ui/Icon.jsx";
import Faq from "@/components/blocks/Faq.jsx";
import ServiceCards from "@/components/blocks/ServiceCards.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";
import NotFound from "@/pages/NotFound.jsx";

// Service page (brief, section 5). The structure is fixed; the content comes from
// src/data/service-content.js and every block without content is left out, so nothing is
// invented. Fees show "Get a quote" until the firm sets a starting fee.
function Block({ id, title, children }) {
  return (
    <section className="lx-svc-block" aria-labelledby={id}>
      <h2 id={id} className="lx-h2-sm">{title}</h2>
      {children}
    </section>
  );
}
const Points = ({ items }) => (
  <ul className="lx-points">
    {items.map((t) => (
      <li key={t}>
        <Icon name="check" size={18} /> {t}
      </li>
    ))}
  </ul>
);

export default function Service() {
  const { category: categoryId, service: slug } = useParams();
  const route = useRouteInfo();
  const s = serviceBySlug(slug);
  if (!s || s.category !== categoryId) return <NotFound />;

  const c = categoryById(s.category);
  const content = contentFor(s.slug);
  // Three related services: the ones the firm chose, otherwise the next ones in the same category.
  const siblings = servicesIn(c.id).filter((x) => x.slug !== s.slug);
  const start = Math.max(0, siblings.findIndex((x) => x.groupId === s.groupId));
  const related = content.related?.length ? content.related.map(serviceBySlug).filter(Boolean) : [...siblings.slice(start), ...siblings.slice(0, start)].slice(0, 3);

  const glance = [
    ["Fees", content.feeFrom ? `Starting from ${content.feeFrom}` : "Get a quote"],
    ["Expected timeline", content.timeline || "Shared with your written quote"],
    content.whoFor && ["Who it's for", content.whoFor],
    ["Handled by", c.handledBy],
  ].filter(Boolean);

  const form = (id, title = `Ask about ${s.title}`) => <EnquiryForm id={id} need={s.title} title={title} text="Our team will call you back." headingLevel={2} />;

  return (
    <>
      <PageBanner
        crumbs={route.crumbs}
        label={c.name}
        title={s.title}
        text={content.benefit || s.note}
        actions={
          <>
            <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-ink">
              {CONSULTATION_LINK.label} <Icon name="arrowUpRight" size={18} />
            </Link>
            <a href={whatsappAbout(s.title)} className="lx-btn lx-btn-outline" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
          </>
        }
        aside={
          <div className="lx-card lx-glance">
            <p className="lx-glance-title">At a glance</p>
            <dl>
              {glance.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <section className="lx-section is-plain" aria-label={`${s.title} details`}>
        <div className="lx-shell lx-svc-layout">
          <div className="lx-svc-main">
            <div className="lx-only-mobile">{form("enquiry")}</div>

            <Block id="svc-overview" title="Overview">
              {content.overview?.length ? (
                content.overview.map((para) => <p key={para}>{para}</p>)
              ) : (
                <p>
                  {s.title} is part of our {c.name} services. Tell us about your business and our team will explain what applies to you, the
                  documents needed and the expected timeline, with a written quote before any work starts.
                </p>
              )}
            </Block>

            {content.extras?.map((x, i) => (
              <Block key={x.title} id={`svc-extra-${i}`} title={x.title}>
                <dl className="lx-defs">
                  {x.items.map((it) => (
                    <div key={it.name}>
                      <dt>{it.name}</dt>
                      <dd>{it.text}</dd>
                    </div>
                  ))}
                </dl>
              </Block>
            ))}

            {content.eligibility?.length > 0 && (
              <Block id="svc-who" title="Who needs it">
                <Points items={content.eligibility} />
              </Block>
            )}
            {content.benefits?.length > 0 && (
              <Block id="svc-benefits" title="Benefits">
                <Points items={content.benefits} />
              </Block>
            )}
            {content.documents?.length > 0 && (
              <Block id="svc-docs" title="Documents required">
                <Points items={content.documents} />
                {content.checklistPdf && (
                  <a href={content.checklistPdf} className="lx-btn lx-btn-outline lx-btn-sm" download>
                    <Icon name="download" size={18} /> Download checklist (PDF)
                  </a>
                )}
              </Block>
            )}
            {content.process?.length > 0 && (
              <Block id="svc-process" title="Process">
                <ol className="lx-process">
                  {content.process.map((step, i) => (
                    <li key={step.title}>
                      <span className="lx-step-num">{pad2(i + 1)}</span>
                      <div>
                        <h3 className="lx-h4">{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>
            )}
            {content.deliverables?.length > 0 && (
              <Block id="svc-deliver" title="What you receive">
                <Points items={content.deliverables} />
              </Block>
            )}

            <aside className="lx-card lx-fees" aria-labelledby="svc-fees">
              <Icon name="receipt" size={22} />
              <div>
                <h2 id="svc-fees" className="lx-h4">{FEES_NOTE.title}</h2>
                <p>{FEES_NOTE.text}</p>
              </div>
            </aside>

            {content.faqs?.length > 0 && (
              <Block id="svc-faq" title="Frequently asked questions">
                <Faq items={content.faqs} />
              </Block>
            )}

            <Block id="svc-related" title="Related services">
              <ServiceCards services={related} />
              <Link to={categoryPath(c.id)} className="lx-more-link">
                All {c.name} services <Icon name="arrowRight" size={16} />
              </Link>
            </Block>

            <div className="lx-only-mobile">{form("enquiry-end", "Send an enquiry")}</div>
            <p className="lx-page-disclaimer">{FOOTER_DISCLAIMER}</p>
          </div>

          <div className="lx-svc-side lx-only-desktop">{form("enquiry-side")}</div>
        </div>
      </section>
    </>
  );
}
