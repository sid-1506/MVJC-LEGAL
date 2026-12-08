import { SITE } from "@/config/site.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";
import { Arrow } from "@/components/ui/Icons.jsx";

// Free consultation: the heading across the top, direct contact on the left, enquiry form on the right.
export default function Consultation() {
  return (
    <section className="lx-section lx-consult" id="consult" aria-labelledby="consult-title">
      <div className="lx-container">
        <SectionHead id="consult-title" eyebrow="Free Consultation." title="Tell us about your business. We will map the *next step.*">
          <p className="lx-muted">
            Share a few details and a team member will call you back with a clear next step, in plain words.
          </p>
        </SectionHead>
        <div className="lx-consult-grid">
          <Reveal as="ul" className="lx-consult-direct">
            <li>
              <span className="lx-label">Call</span>
              <a className="lx-link" href={telHref} aria-label={`Call ${SITE.shortName} on ${SITE.phone}`}>{SITE.phone}</a>
            </li>
            <li>
              <span className="lx-label">WhatsApp</span>
              <a className="lx-link" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
                Message us <Arrow />
              </a>
            </li>
          </Reveal>
          <Reveal delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
