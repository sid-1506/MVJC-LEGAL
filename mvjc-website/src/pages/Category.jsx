import { Link, useParams } from "react-router-dom";
import { CONSULTATION_LINK } from "@/config/navigation.js";
import { categoryById, categoryPath, serviceBySlug, servicesIn, slugify } from "@/data/catalogue.js";
import { contentFor } from "@/data/service-content.js";
import { FAQ } from "@/data/faq.js";
import { whatsappAbout } from "@/lib/contact-links.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Icon from "@/components/ui/Icon.jsx";
import Faq from "@/components/blocks/Faq.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";
import Approach from "@/sections/home/Approach.jsx";
import NotFound from "@/pages/NotFound.jsx";

// Category page (brief, section 5): what the category covers, who handles it, every service under
// its sub-headings, our approach, related questions, related categories and the enquiry form.
export default function Category() {
  const { category: id } = useParams();
  const route = useRouteInfo();
  const c = categoryById(id);
  if (!c) return <NotFound />;

  const services = servicesIn(c.id);
  const slugs = new Set(services.map((s) => s.slug));
  // Questions from the central list and from the category's service pages, without repeats.
  const faqs = [...FAQ.filter((f) => f.services.some((s) => slugs.has(s))), ...services.flatMap((s) => contentFor(s.slug).faqs || [])].filter(
    (f, i, all) => all.findIndex((x) => x.q === f.q) === i
  );

  return (
    <>
      <PageBanner
        crumbs={route.crumbs}
        label="Service category"
        title={c.title}
        text={c.description}
        actions={
          <>
            <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-ink">
              {CONSULTATION_LINK.label} <Icon name="arrowUpRight" size={18} />
            </Link>
            <a href={whatsappAbout(c.name)} className="lx-btn lx-btn-outline" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
          </>
        }
        aside={
          <div className="lx-card lx-glance">
            <span className="lx-card-icon"><Icon name={c.icon} size={24} /></span>
            <dl>
              <div>
                <dt>Handled by</dt>
                <dd>{c.handledBy}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>{services.length}</dd>
              </div>
            </dl>
          </div>
        }
      >
        <nav aria-label={`${c.name} sections`}>
          <ul className="lx-chips lx-banner-chips">
            {c.groups.map((g) => (
              <li key={g.title}>
                <a href={`#${slugify(g.title)}`} className="lx-chip is-link">{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageBanner>

      <Section tone="plain" labelledBy="cat-services">
        <h2 id="cat-services" className="sr-only">{c.name} services</h2>
        <div className="lx-groups">
          {c.groups.map((g) => {
            const own = services.filter((s) => s.groupId === slugify(g.title));
            const links = g.items.filter((it) => typeof it === "object" && it.link).map((it) => serviceBySlug(it.link)).filter(Boolean);
            return (
              <section key={g.title} id={slugify(g.title)} className="lx-group" aria-labelledby={`g-${slugify(g.title)}`}>
                <h3 id={`g-${slugify(g.title)}`} className="lx-group-title">{g.title}</h3>
                <ul className="lx-svc-grid">
                  {own.map((s) => (
                    <li key={s.slug}>
                      <Link to={s.path} className="lx-svc-card">
                        <span className="lx-svc-name">{s.title}</span>
                        {s.note && <span className="lx-svc-note">{s.note}</span>}
                        <Icon name="arrowUpRight" size={18} className="lx-svc-arrow" />
                      </Link>
                    </li>
                  ))}
                  {links.map((s) => (
                    <li key={s.slug}>
                      <Link to={s.path} className="lx-svc-card is-cross">
                        <span className="lx-svc-name">{s.title}</span>
                        <span className="lx-svc-note">Listed under {categoryById(s.category).name}</span>
                        <Icon name="arrowUpRight" size={18} className="lx-svc-arrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        {c.relatedNote && (
          <p className="lx-note">
            <Icon name="help" size={18} /> {c.relatedNote.text}{" "}
            <Link to={categoryPath(c.relatedNote.category)}>View {categoryById(c.relatedNote.category).name}</Link>
          </p>
        )}
      </Section>

      <Approach tone="paper" headingId="cat-approach" />

      {faqs.length > 0 && (
        <Section tone="plain" labelledBy="cat-faq">
          <SectionHeader id="cat-faq" label="Questions" title={`Questions about ${c.name}`} />
          <Faq items={faqs} links />
        </Section>
      )}

      <Section tone="plain" labelledBy="cat-related">
        <SectionHeader id="cat-related" label="Related" title="Related services" />
        <ul className="lx-related-cats">
          {c.related.filter((r) => r !== c.id).map(categoryById).filter(Boolean).map((r) => (
            <li key={r.id}>
              <Link to={categoryPath(r.id)} className="lx-card lx-cat-card is-small">
                <span className="lx-card-icon"><Icon name={r.icon} size={22} /></span>
                <div>
                  <h3 className="lx-h3">{r.name}</h3>
                  <p>{r.description}</p>
                </div>
                <Icon name="arrowUpRight" size={18} className="lx-cat-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaPanel id="cat-cta" title={`Talk to us about ${c.name}`} text="Tell us what your business needs. We reply with the steps, the documents and a written quote." topic={c.name}>
        <EnquiryForm need={c.name} title="Send an enquiry" />
      </CtaPanel>
    </>
  );
}
