import { Link } from "react-router-dom";
import { EXPERTISE_HEAD } from "@/data/home.js";
import { PRIORITY_CATEGORIES, SUPPORTING_CATEGORIES, categoryPath } from "@/data/catalogue.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Photo from "@/components/ui/Photo.jsx";
import Icon from "@/components/ui/Icon.jsx";

// 3.4 Core expertise (brief): the five priority categories as large cards (the first beside a
// photo card, as in the reference bento), then the three supporting ones as smaller cards.
const Tile = ({ c, small }) => (
  <Link to={categoryPath(c.id)} className={`lx-card lx-tile ${small ? "is-small" : ""}`}>
    <span className="lx-tile-top">
      <Icon name={c.icon} size={small ? 24 : 28} strokeWidth={1.5} />
      <span className="lx-round" aria-hidden="true"><Icon name="arrowUpRight" size={18} /></span>
    </span>
    <span className="lx-tile-body">
      <span className="lx-h3">{c.name}</span>
      <span className="lx-tile-text">{c.description}</span>
    </span>
  </Link>
);

export default function Expertise() {
  const [first, ...others] = PRIORITY_CATEGORIES;
  return (
    <Section labelledBy="expertise-title">
      <SectionHeader id="expertise-title" label={EXPERTISE_HEAD.label} title={EXPERTISE_HEAD.title} note={<p>{EXPERTISE_HEAD.intro}</p>} />
      <Reveal as="ul" group className="lx-expertise">
        <li className="lx-fade is-lead">
          <Tile c={first} />
        </li>
        <li className="lx-fade is-photo" style={{ "--i": 1 }} aria-hidden="true">
          <div className="lx-card lx-photo-card is-top">
            <Photo name="seal" decorative sizes="(min-width: 1024px) 30vw, 100vw" />
          </div>
        </li>
        {others.map((c, i) => (
          <li key={c.id} className="lx-fade" style={{ "--i": i + 2 }}>
            <Tile c={c} />
          </li>
        ))}
      </Reveal>
      <Reveal as="ul" group className="lx-expertise-small">
        {SUPPORTING_CATEGORIES.map((c, i) => (
          <li key={c.id} className="lx-fade" style={{ "--i": i }}>
            <Tile c={c} small />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
