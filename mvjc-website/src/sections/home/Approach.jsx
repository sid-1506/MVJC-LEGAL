import { APPROACH } from "@/data/home.js";
import { pad2 } from "@/lib/format.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";

// 3.5 Our approach (brief): five steps in order, as light cards. Also used on category pages.
export default function Approach({ tone = "plain", headingId = "approach-title" }) {
  return (
    <Section tone={tone} labelledBy={headingId}>
      <SectionHeader id={headingId} label={APPROACH.label} title={APPROACH.title} />
      <Reveal as="ol" group className="lx-steps">
        {APPROACH.steps.map((s, i) => (
          <li key={s.title} className="lx-card lx-step lx-fade" style={{ "--i": i }}>
            <span className="lx-step-top">
              <Icon name={s.icon} size={26} strokeWidth={1.5} />
              <span className="lx-step-num">{pad2(i + 1)}</span>
            </span>
            <span className="lx-step-body">
              <h3 className="lx-h3">{s.title}</h3>
              <p>{s.text}</p>
            </span>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
