import { Link } from "react-router-dom";
import { TOOLS } from "@/data/home.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";
import WarningQuestion from "@/sections/home/WarningQuestion.jsx";
import HealthCheck from "@/sections/home/HealthCheck.jsx";

// 3.9 "Not Sure Where to Start?" (brief). Each tool card appears once its quiz, page or PDF exists
// (src/data/home.js); until then the section offers the rotating questions and the health check.
export default function StartHere() {
  const tools = TOOLS.cards.filter((c) => c.href || c.checklist);
  return (
    <Section id="health-check" labelledBy="start-title">
      <SectionHeader
        id="start-title"
        label={TOOLS.label}
        title={TOOLS.title}
        note={<p>Answer a few Yes or No questions to see which registrations and filings may need attention. Nothing you answer is stored.</p>}
      />
      {tools.length > 0 && (
        <Reveal as="ul" group className="lx-tools">
          {tools.map((t, i) => (
            <li key={t.title} className="lx-fade" style={{ "--i": i }}>
              {t.checklist ? (
                <a href={t.checklist} className="lx-card lx-tool" download>
                  <Icon name={t.icon} size={22} /> {t.title}
                </a>
              ) : (
                <Link to={t.href} className="lx-card lx-tool">
                  <Icon name={t.icon} size={22} /> {t.title}
                </Link>
              )}
            </li>
          ))}
        </Reveal>
      )}
      <div className="lx-start-grid">
        <WarningQuestion />
        <HealthCheck />
      </div>
    </Section>
  );
}
