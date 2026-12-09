import { SITE } from "@/config/site.js";
import { INTRO, APPROACH } from "@/data/home.js";
import { CATEGORIES, SERVICES } from "@/data/catalogue.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Photo from "@/components/ui/Photo.jsx";
import { PairLink } from "@/components/ui/ArrowLink.jsx";
import Icon from "@/components/ui/Icon.jsx";

// "About MVJC", laid out like the reference "About" block: pill on the left, the brand description
// (brief) as a two-tone statement, three cards (text card with three small features and a
// "Contact Us" button, a photo with its title on top, stacked photos with a caption), then a
// centred row of figures. The figures are counted from the site's own content, never estimated.
const [lead, rest] = SITE.description.split(", delivered ");
const FIGURES = [
  { value: CATEGORIES.length, label: "service categories" },
  { value: SERVICES.length, label: "services, each with its own page" },
  { value: APPROACH.steps.length, label: "steps, from first call to growth" },
  { value: 3, label: "professions: advocates, CAs and CSs" },
];

export default function Intro() {
  return (
    <Section id="about-mvjc" labelledBy="intro-title">
      <SectionHeader id="intro-title" label={INTRO.label} parts={[`${lead},`, `delivered ${rest}`]} layout="split" />

      <Reveal group className="lx-bento lx-intro-bento">
        <article className="lx-card lx-intro-card lx-fade">
          <span className="lx-card-icon"><Icon name="compass" size={30} strokeWidth={1.5} /></span>
          <p className="lx-intro-card-text">{INTRO.card.text}</p>
          <ul className="lx-mini">
            {INTRO.card.points.map((pt) => (
              <li key={pt.text}>
                <Icon name={pt.icon} size={18} />
                <span>{pt.text}</span>
              </li>
            ))}
          </ul>
          <div className="lx-card-foot">
            <PairLink to="/contact">Contact Us</PairLink>
          </div>
        </article>

        <article className="lx-card lx-photo-card is-top lx-fade" style={{ "--i": 1 }}>
          <Photo name="documents" decorative sizes="(min-width: 1024px) 34vw, 100vw" />
          <div className="lx-photo-card-cap">
            <h3>{INTRO.photoTitle}</h3>
          </div>
        </article>

        <article className="lx-card lx-stack-card lx-fade" style={{ "--i": 2 }}>
          <div className="lx-stack" aria-hidden="true">
            <Photo name="seal" decorative sizes="160px" />
            <Photo name="calculator" decorative sizes="160px" />
            <Photo name="library" decorative sizes="160px" />
          </div>
          <p>{INTRO.stackText}</p>
        </article>
      </Reveal>

      <Reveal as="ul" group className="lx-stats">
        {FIGURES.map((f, i) => (
          <li key={f.label} className="lx-fade" style={{ "--i": i }}>
            <span className="lx-stat-value">{f.value}</span>
            <span className="lx-stat-label">{f.label}</span>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
