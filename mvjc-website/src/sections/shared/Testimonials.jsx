import { TESTIMONIALS } from "@/config/site.js";
import Reveal from "@/components/ui/Reveal.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";

// Client testimonials. Renders nothing until real ones are added to TESTIMONIALS in
// src/config/site.js. Never add invented quotes.
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="lx-section lx-alt" aria-labelledby="testimonials-title">
      <div className="lx-container">
        <SectionHead id="testimonials-title" eyebrow="Clients." title="What our *clients say*" />
        <Reveal group as="ul" className="lx-quotes">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="lx-quote lx-box lx-fade" style={{ "--i": i }}>
              <blockquote>{t.quote}</blockquote>
              <p><strong>{t.name}</strong>{t.role && <span>, {t.role}</span>}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
