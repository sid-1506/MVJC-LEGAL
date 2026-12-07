import { telHref, whatsappHref } from "@/lib/contact-links.js";

const WHATSAPP_GREETING = "Hi MVJC, I would like to know more about your services.";

// Mobile-only bar: click-to-call and WhatsApp on every page (Brief, Section 4.4).
export default function QuickActions() {
  return (
    <div className="quick-actions" role="group" aria-label="Quick contact">
      <a className="qa qa-call" href={telHref}>
        Call
      </a>
      <a className="qa qa-wa" href={whatsappHref(WHATSAPP_GREETING)} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
