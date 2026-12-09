import { SITE, WHATSAPP_MESSAGES } from "@/config/site.js";

// Link targets built from the contact details in config/site.js.
export const telHref = `tel:${SITE.phoneHref}`;
export const mailtoHref = SITE.email ? `mailto:${SITE.email}` : null;

// https://wa.me/<number>?text=<prefilled, URL-encoded message>
export const whatsappHref = (message = WHATSAPP_MESSAGES.general) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

// WhatsApp link whose message names the page or service (brief, section 7):
// "Hi, I'd like to know about Trademark Registration."
export const whatsappAbout = (name) => whatsappHref(name ? WHATSAPP_MESSAGES.page.replace("{page}", name) : WHATSAPP_MESSAGES.general);
