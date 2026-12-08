import { Link } from "react-router-dom";
import { SITE, SERVICES, FEATURED_SERVICES, serviceById } from "@/config/site.js";
import { whatsappHref } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import Photo from "@/components/ui/Photo.jsx";
import { Arrow, WhatsAppIcon } from "@/components/ui/Icons.jsx";
import ServiceList from "@/sections/shared/ServiceList.jsx";

// Roughly how wide each card's photograph is shown (the grid is in styles/sections/home/services.css).
const SIZES = [
  "(min-width: 1024px) 25vw, (min-width: 600px) 50vw, 100vw",
  "(min-width: 1024px) 50vw, 100vw",
  "(min-width: 1024px) 25vw, (min-width: 600px) 50vw, 100vw",
  "(min-width: 1024px) 34vw, (min-width: 600px) 50vw, 100vw",
  "(min-width: 1024px) 42vw, (min-width: 600px) 50vw, 100vw",
];

// 3. Services. First the five most requested (FSSAI, GST, Trademark, Company Incorporation,
// LLP) as photo cards of different sizes, then every service group as a numbered list.
export default function ServicesOverview() {
  const openEnquiry = useOpenEnquiry();

  return (
    <section className="lx-section lx-services" id="services" data-doodle-cross="right" data-doodle-checkpoint="search" data-doodle-mobile aria-labelledby="services-title">
      <div className="lx-container">
        <SectionHead id="services-title" eyebrow="Our Services." title="Everything your business needs, *under one roof*" />

        <Reveal group as="ul" className="lx-works" aria-label="Most requested services">
          {FEATURED_SERVICES.map((f, i) => (
            <li key={f.id} className="lx-work lx-fade" style={{ "--i": i % 3 }}>
              <div className="lx-work-photo">
                <Photo name={f.photo} sizes={SIZES[i]} />
              </div>
              <div className="lx-work-text">
                <h3>{f.name}</h3>
                <p>{f.text}</p>
                <div className="lx-work-actions">
                  <button
                    type="button"
                    className="lx-link"
                    onClick={() => openEnquiry({ need: serviceById(f.serviceId).title, details: `Interested in: ${f.name}.` })}
                    aria-label={`Get started with ${f.name}`}
                  >
                    Get Started
                  </button>
                  <a className="lx-work-wa" href={whatsappHref(f.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label={`Ask ${SITE.shortName} on WhatsApp about ${f.name}`}>
                    <WhatsAppIcon size={20} />
                  </a>
                </div>
              </div>
            </li>
          ))}
          <li className="lx-work-more lx-fade" style={{ "--i": 2 }}>
            <Link to="/services" className="lx-box">
              <span className="lx-label">{pad2(SERVICES.length)} service groups</span>
              <span className="lx-work-more-title">All services <Arrow /></span>
            </Link>
          </li>
        </Reveal>

        <ServiceList />
      </div>
    </section>
  );
}
