import { Link } from "react-router-dom";
import { FAQ } from "@/data/faq.js";
import { ARTICLES, CHECKLISTS, latestArticles } from "@/data/resources.js";
import { serviceBySlug } from "@/data/catalogue.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Icon from "@/components/ui/Icon.jsx";
import Faq from "@/components/blocks/Faq.jsx";
import ArticleCards from "@/components/blocks/ArticleCards.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";

// Resources (brief, section 6): articles, document checklists and the central FAQ list, each
// answer linked to its services. Articles and checklists appear once the firm supplies them.
export default function Resources() {
  const route = useRouteInfo();
  return (
    <>
      <PageBanner crumbs={route.crumbs} label="Resources" title="Guides, checklists and answers" text="Plain answers to the questions businesses ask most about registration, trademarks, licences, GST and annual compliance." />

      {ARTICLES.length > 0 && (
        <Section tone="plain" labelledBy="res-articles">
          <SectionHeader id="res-articles" label="Articles" title="Guides" />
          <ArticleCards items={latestArticles(ARTICLES.length)} />
        </Section>
      )}

      {CHECKLISTS.length > 0 && (
        <Section tone="plain" labelledBy="res-checklists">
          <SectionHeader id="res-checklists" label="Checklists" title="Documents checklists" />
          <ul className="lx-tools">
            {CHECKLISTS.map((c) => (
              <li key={c.file}>
                <a href={c.file} className="lx-card lx-tool" download>
                  <Icon name="download" size={22} /> {serviceBySlug(c.service)?.title || c.service}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section labelledBy="res-faq">
        <SectionHeader id="res-faq" label="FAQ" title="Frequently asked questions" note={<p>General answers only, not advice for a specific case. <Link to="/contact">Ask us about yours.</Link></p>} />
        <Faq items={FAQ} links />
      </Section>

      <CtaPanel title="Have a question that is not here?" text="Ask our team. We reply in plain words with a clear next step." />
    </>
  );
}
