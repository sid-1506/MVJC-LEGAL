import { SITE } from "@/config/site.js";
import { mailtoHref, telHref, whatsappHref } from "@/lib/contact-links.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";
import Icon from "@/components/ui/Icon.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";

// Contact (brief, section 6): every way to reach the firm, the office map and the full enquiry
// form. Details not yet provided by the client (src/config/site.js) are left out.
export default function Contact() {
  const route = useRouteInfo();
  const items = [
    { icon: "phone", label: "Call", value: SITE.phone, href: telHref },
    { icon: "whatsapp", label: "WhatsApp", value: "Message us", href: whatsappHref(), external: true },
    mailtoHref && { icon: "mail", label: "Email", value: SITE.email, href: mailtoHref },
    SITE.address && { icon: "pin", label: "Office", value: SITE.address, href: SITE.mapUrl, external: true },
    SITE.hours && { icon: "clock", label: "Office hours", value: SITE.hours },
  ].filter(Boolean);

  return (
    <>
      <PageBanner crumbs={route.crumbs} label="Contact us" title="Talk to MVJC" text={`${SITE.tagline} Call, WhatsApp or send the form below.${SITE.responseTime ? ` ${SITE.responseTime}` : ""}`} />
      <section className="lx-section is-plain" aria-label="Ways to reach us">
        <div className="lx-shell lx-contact">
          <div className="lx-contact-side">
            <ul className="lx-contact-list">
              {items.map((it) => (
                <li key={it.label} className="lx-card">
                  <span className="lx-card-icon"><Icon name={it.icon} size={22} /></span>
                  <div>
                    <p className="lx-contact-label">{it.label}</p>
                    {it.href ? (
                      <a href={it.href} {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{it.value}</a>
                    ) : (
                      <p>{it.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {SITE.mapEmbedUrl && (
              <iframe className="lx-map" src={SITE.mapEmbedUrl} title={`${SITE.brandName} office on Google Maps`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            )}
          </div>
          <EnquiryForm variant="full" headingLevel={2} title="Send an enquiry" text="Tell us what you need. Fields marked optional can be left empty." />
        </div>
      </section>
    </>
  );
}
