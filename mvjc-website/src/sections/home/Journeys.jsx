import { Link } from "react-router-dom";
import { JOURNEYS_HEAD } from "@/data/home.js";
import { JOURNEYS, journeyPath } from "@/data/journeys.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";

// 3.3 "What do you need today?" (brief): four journey cards, each opening its own page.
export default function Journeys() {
  return (
    <Section labelledBy="journeys-title">
      <SectionHeader id="journeys-title" label={JOURNEYS_HEAD.label} title={JOURNEYS_HEAD.title} note={<p>Choose where you are. Each path lists the steps in order, with a page for every service.</p>} />
      <Reveal as="ul" group className="lx-journeys">
        {JOURNEYS.map((j, i) => (
          <li key={j.id} className="lx-fade" style={{ "--i": i }}>
            <Link to={journeyPath(j.id)} className="lx-card lx-tile">
              <span className="lx-tile-top">
                <Icon name={j.icon} size={28} strokeWidth={1.5} />
                <span className="lx-round" aria-hidden="true"><Icon name="arrowUpRight" size={18} /></span>
              </span>
              <span className="lx-tile-body">
                <span className="lx-h3">{j.name}</span>
                <span className="lx-tile-text">{j.line}</span>
                <span className="lx-tile-meta">{j.bundles}</span>
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
