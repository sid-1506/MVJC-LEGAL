import { SITE } from "@/config/site.js";
import { telHref, whatsappAbout } from "@/lib/contact-links.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import Icon from "@/components/ui/Icon.jsx";
import ConsultationForm from "@/components/forms/ConsultationForm.jsx";

// Get a Consultation (brief, section 6): the visitor proposes a date, a part of the day and a way
// to talk; the team confirms. Nothing is booked automatically.
const STEPS = [
  { icon: "calendar", text: "Choose a date, a time of day and how you would like to talk." },
  { icon: "phone", text: "Our team calls or messages you to confirm the slot." },
  { icon: "receipt", text: "After the consultation you receive a written quote before any work starts." },
];

export default function Consultation() {
  const route = useRouteInfo();
  return (
    <>
      <PageBanner crumbs={route.crumbs} label="Get a consultation" title="Book a consultation" text="Tell us when suits you. A consultation is the quickest way to know what your business needs, in what order and at what cost." />
      <section className="lx-section is-plain" aria-label="How booking works">
        <div className="lx-shell lx-contact">
          <div className="lx-contact-side">
            <ol className="lx-howto">
              {STEPS.map((s, i) => (
                <li key={s.text} className="lx-card">
                  <span className="lx-card-icon"><Icon name={s.icon} size={22} /></span>
                  <p>
                    <strong>{i + 1}.</strong> {s.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="lx-note">
              Prefer to talk now? Call <a href={telHref}>{SITE.phone}</a> or{" "}
              <a href={whatsappAbout("a consultation")} target="_blank" rel="noopener noreferrer">WhatsApp us</a>.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
