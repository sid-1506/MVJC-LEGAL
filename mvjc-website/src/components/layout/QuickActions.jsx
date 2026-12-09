import { SITE } from "@/config/site.js";
import { telHref, whatsappAbout } from "@/lib/contact-links.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import Icon from "@/components/ui/Icon.jsx";

// Always within reach (brief, section 7). Phones: a bar along the bottom with WhatsApp and
// Call Now. Wider screens: a round WhatsApp button in the corner. The WhatsApp message names the
// page the visitor is on ("Hi, I'd like to know about Trademark Registration.").
export default function QuickActions() {
  const route = useRouteInfo();
  const topic = ["home", "notFound", "thanks", "contact", "consultation", "legal"].includes(route.kind) ? null : route.name;
  const wa = whatsappAbout(topic);

  return (
    <nav className="lx-quick" aria-label="Quick contact">
      <div className="lx-bar">
        <a href={wa} className="lx-bar-item is-wa" target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={22} />
          <span>WhatsApp</span>
        </a>
        <a href={telHref} className="lx-bar-item is-call">
          <Icon name="phone" size={22} />
          <span>Call Now</span>
        </a>
      </div>
      <a href={wa} className="lx-float-wa" target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${SITE.shortName} on WhatsApp`}>
        <Icon name="whatsapp" size={26} />
      </a>
    </nav>
  );
}
