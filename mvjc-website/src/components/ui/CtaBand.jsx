import { SITE } from "@/config/site.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";
import Reveal from "@/components/ui/Reveal.jsx";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons.jsx";

// "Talk to an expert" band with Call and WhatsApp, placed after every two or three sections.
export default function CtaBand({ title = "Talk to an expert", text = "A short call is usually enough to know what your business needs, and in what order.", message }) {
  return (
    <aside className="lx-cta" aria-label={title}>
      <Reveal group className="lx-container lx-cta-inner">
        <div className="lx-fade">
          <p className="lx-cta-title">{title}</p>
          <p className="lx-cta-text">{text}</p>
        </div>
        <div className="lx-cta-actions lx-fade" style={{ "--i": 1 }}>
          <a className="lx-btn lx-btn-gold" href={telHref}>
            <PhoneIcon size={18} /> Call {SITE.phone}
          </a>
          <a className="lx-btn" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </div>
      </Reveal>
    </aside>
  );
}
