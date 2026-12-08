import { SITE, WHATSAPP_MESSAGES } from "@/config/site.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons.jsx";

// Call and WhatsApp on every page.
// Mobile (under 768px): a fixed bottom bar with two equal buttons.
// Desktop: a floating stack at the bottom right, WhatsApp above Call; labels show on hover.
// WhatsApp: burgundy with gold text and a thin gold border. Call: gold with dark ink text.
export default function QuickActions() {
  return (
    <nav className="lx-quick" aria-label="Quick contact">
      <a className="lx-qa lx-qa-wa" href={whatsappHref(WHATSAPP_MESSAGES.general)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>
        <span className="lx-qa-icon"><WhatsAppIcon size={22} /></span>
        <span className="lx-qa-label">WhatsApp</span>
      </a>
      <a className="lx-qa lx-qa-call" href={telHref} aria-label={`Call now: ${SITE.phone}`}>
        <span className="lx-qa-icon"><PhoneIcon size={22} /></span>
        <span className="lx-qa-label">Call Now</span>
      </a>
    </nav>
  );
}
