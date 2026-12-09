import { Link } from "react-router-dom";
import { WHO_HEAD } from "@/data/home.js";
import { AUDIENCES } from "@/data/audiences.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Icon from "@/components/ui/Icon.jsx";

// 3.7 Who we serve (brief): one chip per client type, each opening its part of the Who We Serve page.
export default function Audiences() {
  return (
    <Section labelledBy="who-title">
      <SectionHeader id="who-title" label={WHO_HEAD.label} title={WHO_HEAD.title} note={<p>Choose yours to see the registrations, licences and filings most relevant to it.</p>} />
      <Reveal as="ul" group className="lx-audience-chips">
        {AUDIENCES.map((a, i) => (
          <li key={a.id} className="lx-fade" style={{ "--i": i }}>
            <Link to={`/who-we-serve#${a.id}`} className="lx-audience-chip">
              <Icon name={a.icon} size={18} /> {a.name}
            </Link>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
