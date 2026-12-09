import { Link } from "react-router-dom";
import { CONSULTATION_LINK } from "@/config/navigation.js";
import { whatsappAbout } from "@/lib/contact-links.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Icon from "@/components/ui/Icon.jsx";

// Closing call to action on inner pages: a dark rounded panel with the consultation and WhatsApp
// buttons. `topic` names the page in the WhatsApp message.
export default function CtaPanel({ id = "cta-title", label = "Get started", title, parts, text, topic, children }) {
  return (
    <Section tone="dark" labelledBy={id} className="lx-cta">
      <div className={`lx-cta-grid ${children ? "has-form" : ""}`}>
        <div>
          <SectionHeader id={id} label={label} title={title} parts={parts} />
          {text && <p className="lx-cta-text">{text}</p>}
          <div className="lx-actions">
            <Link to={CONSULTATION_LINK.to} className="lx-btn lx-btn-gold">
              {CONSULTATION_LINK.label} <Icon name="arrowUpRight" size={18} />
            </Link>
            <a href={whatsappAbout(topic)} className="lx-btn lx-btn-outline" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
        {children}
      </div>
    </Section>
  );
}
