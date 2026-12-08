import { useRef } from "react";
import { SITE, WHATSAPP_MESSAGES } from "@/config/site.js";
import { HERO } from "@/data/home.js";
import { whatsappHref } from "@/lib/contact-links.js";
import { useScrollProgress } from "@/motion";
import useMediaQuery from "@/hooks/useMediaQuery.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import HeroPhoto from "@/components/ui/HeroPhoto.jsx";
import { Arrow, ChevronDown, WhatsAppIcon } from "@/components/ui/Icons.jsx";
import WarningQuestion from "@/sections/home/WarningQuestion.jsx";

// 1. Hero: a full-width dark photograph with the header over it. The headline sits top left in
// large capitals with its middle line stepped in, the short description top right, the rotating
// question in a hairline box bottom left and the two actions bottom right.
// Page-load order: headline lines, description, question, actions.
export default function Hero() {
  const ref = useRef(null);
  const mediaRef = useRef(null);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const openEnquiry = useOpenEnquiry();

  // Desktop only: the photograph drifts down a little as the hero scrolls away.
  useScrollProgress(ref, {
    mode: "exit",
    enabled: desktop,
    still: 0,
    onChange(p) {
      if (mediaRef.current) mediaRef.current.style.transform = `translate3d(0, ${(56 * p).toFixed(1)}px, 0)`;
    },
  });

  return (
    <section className="lx-hero lx-hero-home lx-dark" data-hero data-dark ref={ref}>
      <div className="lx-hero-media" ref={mediaRef}>
        <HeroPhoto name="home" className="lx-enter-photo" />
      </div>

      <div className="lx-container lx-hero-inner">
        <div className="lx-hero-top">
          <div>
            <p className="lx-label lx-hero-caption lx-enter" style={{ "--d": "80ms" }}>{HERO.caption}</p>
            <h1 className="lx-display" aria-label={SITE.tagline}>
              {HERO.lines.map((line, i) => (
                <span key={line} className="lx-enter-line" style={{ "--d": `${120 + i * 80}ms` }} aria-hidden="true">
                  <span>{line}</span>
                </span>
              ))}
            </h1>
          </div>
          <p className="lx-hero-sub lx-enter" style={{ "--d": "300ms" }}>{HERO.sub}</p>
        </div>

        <div className="lx-hero-bottom">
          <WarningQuestion className="lx-enter" style={{ "--d": "360ms" }} />
          <div className="lx-hero-cta lx-enter" style={{ "--d": "420ms" }}>
            <button type="button" className="lx-btn lx-btn-outline" onClick={() => openEnquiry()}>
              Book a Free Consultation <Arrow />
            </button>
            <a className="lx-btn lx-btn-outline" href={whatsappHref(WHATSAPP_MESSAGES.general)} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp with ${SITE.shortName}`}>
              <WhatsAppIcon size={16} /> Chat on WhatsApp
            </a>
          </div>
          <a className="lx-hero-scroll lx-enter" href="#about" style={{ "--d": "480ms" }}>
            Scroll to explore <ChevronDown />
          </a>
        </div>
      </div>
    </section>
  );
}
