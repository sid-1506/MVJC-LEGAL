import { Link } from "react-router-dom";
import { ABOUT, SITE } from "@/config/site.js";
import { MEANING, NETWORK, STORY } from "@/data/about.js";
import { categoryById, categoryPath } from "@/data/catalogue.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Photo from "@/components/ui/Photo.jsx";
import Icon from "@/components/ui/Icon.jsx";
import CtaPanel from "@/components/blocks/CtaPanel.jsx";

// About (brief, section 6). The founder's message, mission and vision, team, figures and office
// photos appear once the client provides them (src/config/site.js, ABOUT).
export default function About() {
  const route = useRouteInfo();
  const { founder, mission, vision, team, figures, officePhotos } = ABOUT;
  return (
    <>
      <PageBanner crumbs={route.crumbs} label={SITE.secondaryLine} title="About MVJC" text={SITE.description} aside={<Photo name="documents" eager sizes="(min-width: 1024px) 40vw, 100vw" className="lx-banner-photo" />} />

      <Section labelledBy="about-story">
        <SectionHeader id="about-story" label="Our story" parts={["Your Business. Your Vision.", "Our Clarity."]} layout="split" />
        <Reveal group className="lx-two-col">
          {STORY.map((s, i) => (
            <article key={s.title} className="lx-card lx-fade" style={{ "--i": i }}>
              <h3 className="lx-h3">{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </Reveal>
      </Section>

      {founder && (
        <Section tone="plain" labelledBy="about-founder">
          <SectionHeader id="about-founder" label="Founder's message" title={founder.name} note={<p>{founder.role}</p>} />
          <div className="lx-founder">
            {founder.photo && <img src={founder.photo} alt={founder.name} loading="lazy" />}
            <div>{founder.message.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </Section>
      )}

      <Section tone="plain" labelledBy="about-meaning">
        <SectionHeader id="about-meaning" label="Our name" title={SITE.meaning} />
        <Reveal as="ul" group className="lx-meaning">
          {MEANING.map((m, i) => (
            <li key={m.letter} className="lx-card lx-fade" style={{ "--i": i }}>
              <span className="lx-meaning-letter" aria-hidden="true">{m.letter}</span>
              <h3 className="lx-h3">{m.word}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </Reveal>
      </Section>

      {(mission || vision) && (
        <Section tone="plain" labelledBy="about-mv">
          <h2 id="about-mv" className="sr-only">Mission and vision</h2>
          <div className="lx-two-col">
            {mission && (
              <article className="lx-card">
                <h3 className="lx-h3">Mission</h3>
                <p>{mission}</p>
              </article>
            )}
            {vision && (
              <article className="lx-card">
                <h3 className="lx-h3">Vision</h3>
                <p>{vision}</p>
              </article>
            )}
          </div>
        </Section>
      )}

      <Section labelledBy="about-network">
        <SectionHeader id="about-network" label="Our professional network" title="Qualified professionals, coordinated by one team" note={<p>{NETWORK.intro}</p>} />
        <Reveal as="ul" group className="lx-network">
          {NETWORK.roles.map((r, i) => (
            <li key={r.title} className="lx-card lx-fade" style={{ "--i": i }}>
              <span className="lx-card-icon"><Icon name={r.icon} size={22} /></span>
              <h3 className="lx-h3">{r.title}</h3>
              <p>{r.text}</p>
              <ul className="lx-chips">
                {r.categories.map(categoryById).map((c) => (
                  <li key={c.id}>
                    <Link to={categoryPath(c.id)} className="lx-chip is-link">{c.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </Reveal>
      </Section>

      {team.length > 0 && (
        <Section tone="plain" labelledBy="about-team">
          <SectionHeader id="about-team" label="Our team" title="The people behind MVJC" />
          <ul className="lx-team">
            {team.map((m) => (
              <li key={m.name} className="lx-card">
                {m.photo && <img src={m.photo} alt={m.name} loading="lazy" />}
                <h3 className="lx-h3">{m.name}</h3>
                <p>{[m.role, m.qualifications, m.years].filter(Boolean).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {figures.length > 0 && (
        <section className="lx-trust" aria-label="MVJC in figures">
          <ul className="lx-shell lx-stats">
            {figures.map((f) => (
              <li key={f.label}>
                <span className="lx-stat-value">{f.value}</span>
                <span className="lx-stat-label">{f.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {officePhotos.length > 0 && (
        <Section tone="plain" labelledBy="about-office">
          <SectionHeader id="about-office" label="Our office" title="Where we work" />
          <ul className="lx-gallery">
            {officePhotos.map((p) => (
              <li key={p.src}>
                <img src={p.src} alt={p.alt} loading="lazy" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaPanel title="Talk to the team" text="Tell us where your business is today. We will tell you what it needs next." />
    </>
  );
}
