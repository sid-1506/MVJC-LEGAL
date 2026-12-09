import { Link } from "react-router-dom";
import { LATEST_HEAD } from "@/data/home.js";
import { latestArticles } from "@/data/resources.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import ArticleCards from "@/components/blocks/ArticleCards.jsx";

// 3.10 Latest from our resources (brief): the three newest articles. Hidden until there are some.
export default function LatestResources() {
  const items = latestArticles(3);
  if (!items.length) return null;
  return (
    <Section tone="plain" labelledBy="latest-title">
      <SectionHeader id="latest-title" label={LATEST_HEAD.label} title={LATEST_HEAD.title} note={<Link to="/resources">All resources</Link>} />
      <ArticleCards items={items} />
    </Section>
  );
}
