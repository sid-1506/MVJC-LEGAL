import { SITE } from "@/config/site.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons.jsx";

// The heading across the top, contact details on the left, enquiry form on the right. Email, address and hours appear
// only once they are filled in src/config/site.js.
export default function ContactDetails() {
  return (
    <section className="lx-section" data-doodle-cross="left" aria-labelledby="reach-title">
      <div className="lx-container">
        <SectionHead id="reach-title" eyebrow="Reach Us." title="Call, message or *write to us*" />
        <div className="lx-consult-grid">
          <Reveal group>
            <div className="lx-contact-actions lx-fade">
              <a className="lx-btn lx-btn-gold" href={telHref}>
                <PhoneIcon size={18} /> Call {SITE.phone}
              </a>
              <a className="lx-btn" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
            <dl className="lx-details lx-fade" style={{ "--i": 1 }}>
              <dt>Phone</dt>
              <dd><a href={telHref}>{SITE.phone}</a></dd>
              <dt>WhatsApp</dt>
              <dd><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">{SITE.phone}</a></dd>
              {mailtoHref && (
                <>
                  <dt>Email</dt>
                  <dd><a href={mailtoHref}>{SITE.email}</a></dd>
                </>
              )}
              {SITE.address && (
                <>
                  <dt>Office</dt>
                  <dd>{SITE.address}</dd>
                </>
              )}
              {SITE.hours && (
                <>
                  <dt>Hours</dt>
                  <dd>{SITE.hours}</dd>
                </>
              )}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
