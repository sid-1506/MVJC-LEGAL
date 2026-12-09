import { WHY } from "@/data/home.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Photo from "@/components/ui/Photo.jsx";
import ArrowLink from "@/components/ui/ArrowLink.jsx";
import Icon from "@/components/ui/Icon.jsx";

// 3.6 Why choose MVJC (brief), in the reference "Why Choose Us" layout: pill, large heading with a
// short note on the right, then a large card, two stacked cards and a tall photo card, and a row
// with the remaining points. The small round icons on the network card stand for the three
// professions (advocates, Chartered Accountants, Company Secretaries).
const NETWORK_ICONS = ["document", "receipt", "calendar"];

export default function WhyChoose() {
  const [contact, network, fees, ...rest] = WHY.points;
  return (
    <Section labelledBy="why-title">
      <SectionHeader id="why-title" label={WHY.label} title={WHY.title} note={<p>{WHY.text}</p>} />

      <Reveal group className="lx-why">
        <article className="lx-card lx-why-big lx-fade">
          <span className="lx-dots" aria-hidden="true" />
          <div>
            <h3 className="lx-h3">{contact.title}</h3>
            <p>{contact.text}</p>
          </div>
        </article>
        <div className="lx-why-mid">
          <article className="lx-card lx-why-card lx-fade" style={{ "--i": 1 }}>
            <h3 className="lx-h3">{fees.title}</h3>
            <p>{fees.text}</p>
          </article>
          <article className="lx-card lx-why-card lx-fade" style={{ "--i": 2 }}>
            <h3 className="lx-h3">{network.title}</h3>
            <span className="lx-avatars" aria-hidden="true">
              {NETWORK_ICONS.map((n) => (
                <span key={n}><Icon name={n} size={16} /></span>
              ))}
            </span>
            <p>{network.text}</p>
          </article>
        </div>
        <article className="lx-card lx-photo-card lx-why-photo lx-fade" style={{ "--i": 3 }}>
          <Photo name="building" decorative sizes="(min-width: 1024px) 28vw, 100vw" />
          <div className="lx-photo-card-cap">
            <p>{WHY.photoText}</p>
            <ArrowLink to="/contact" label="Contact MVJC" tone="light" />
          </div>
        </article>
      </Reveal>

      <Reveal as="ul" group className="lx-why-row">
        {rest.map((pt, i) => (
          <li key={pt.title} className="lx-card lx-why-card lx-fade" style={{ "--i": i }}>
            <Icon name={pt.icon} size={22} className="lx-why-icon" />
            <h3 className="lx-h3">{pt.title}</h3>
            <p>{pt.text}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
