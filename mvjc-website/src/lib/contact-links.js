import { SITE, WHATSAPP_MESSAGES } from "@/config/site.js";

// Link targets built from the contact details in config/site.js.
export const telHref = `tel:${SITE.phoneHref}`;
export const mailtoHref = SITE.email ? `mailto:${SITE.email}` : null;

// https://wa.me/<number>?text=<prefilled, URL-encoded message>
export const whatsappHref = (message = WHATSAPP_MESSAGES.general) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

// WhatsApp link for one service: its own message from config, or the general template.
export const serviceWhatsappHref = (service) =>
  whatsappHref(service.whatsapp || WHATSAPP_MESSAGES.service.replace("{service}", service.title || service.name));
