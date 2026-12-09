import { Link, useLocation } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { whatsappAbout } from "@/lib/contact-links.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";
import Icon from "@/components/ui/Icon.jsx";

// Shown after any form is sent (brief, section 7): what happens next and a quicker way to talk.
const NEXT = [
  { icon: "search", text: "Our team reads your enquiry." },
  { icon: "phone", text: "We call or message you on the number you gave." },
  { icon: "receipt", text: "You receive the steps and a written quote before any work starts." },
];

export default function ThankYou() {
  const { state } = useLocation();
  const need = state?.need && state.need !== "Not sure yet" ? state.need : null;
  return (
    <>
      <PageBanner
        crumbs={[]}
        label="Enquiry received"
        title="Thank you."
        text={`Your enquiry has reached ${SITE.shortName}${need ? ` (${need})` : ""}. Here is what happens next.`}
        aside={<RegisteredStamp text="ENQUIRY RECEIVED ✓" size={180} landed />}
        actions={
          <>
            <a href={whatsappAbout(need)} className="lx-btn lx-btn-ink" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Continue on WhatsApp
            </a>
            <Link to="/services" className="lx-btn lx-btn-outline">Browse services</Link>
          </>
        }
      >
        <ol className="lx-howto is-inline">
          {NEXT.map((s, i) => (
            <li key={s.text} className="lx-card">
              <span className="lx-card-icon"><Icon name={s.icon} size={20} /></span>
              <p>
                <strong>{i + 1}.</strong> {s.text}
              </p>
            </li>
          ))}
        </ol>
      </PageBanner>
    </>
  );
}
