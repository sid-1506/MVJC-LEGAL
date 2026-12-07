import { SITE } from "@/config/site.js";

// Link targets built from the contact details in config/site.js.
export const telHref = `tel:${SITE.phoneHref}`;
export const mailtoHref = `mailto:${SITE.email}`;
export const whatsappHref = (message) =>
  `https://wa.me/${SITE.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
