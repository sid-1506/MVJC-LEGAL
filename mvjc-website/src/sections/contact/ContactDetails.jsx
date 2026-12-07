import Reveal from "@/components/ui/Reveal.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";
import { SITE } from "@/config/site.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";

// Contact details on the left, enquiry form on the right.
export default function ContactDetails() {
  return (
    <section className="lx-section">
      <div className="lx-container lx-consult-grid">
        <Reveal>
          <h2 className="lx-h2">Reach Us</h2>
          <dl className="lx-details">
            <dt>Phone</dt>
            <dd><a href={telHref}>{SITE.phone}</a></dd>
            <dt>WhatsApp</dt>
            <dd><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">Message us ↗</a></dd>
            <dt>Email</dt>
            <dd><a href={mailtoHref}>{SITE.email}</a></dd>
            <dt>Office</dt>
            <dd>{SITE.address}</dd>
            <dt>Hours</dt>
            <dd>{SITE.hours}</dd>
          </dl>
        </Reveal>
        <Reveal delay={100}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
