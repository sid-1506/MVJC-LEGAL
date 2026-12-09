import { GOOGLE_REVIEWS, TESTIMONIALS } from "@/config/site.js";
import { TESTIMONIALS_HEAD } from "@/data/home.js";
import { serviceBySlug } from "@/data/catalogue.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";

// 3.8 Testimonials (brief): real clients only, with their consent, and the Google rating once the
// firm's profile exists. Each part stays hidden until it has content (src/config/site.js).
export default function Testimonials() {
  const hasReviews = GOOGLE_REVIEWS.rating && GOOGLE_REVIEWS.count && GOOGLE_REVIEWS.url;
  if (!TESTIMONIALS.length && !hasReviews) return null;
  return (
    <Section labelledBy="testimonials-title">
      <SectionHeader
        id="testimonials-title"
        label={TESTIMONIALS_HEAD.label}
        title={TESTIMONIALS_HEAD.title}
        note={
          hasReviews && (
            <p>
              Rated {GOOGLE_REVIEWS.rating} out of 5 from {GOOGLE_REVIEWS.count} reviews.{" "}
              <a href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener noreferrer">Read them on Google</a>
            </p>
          )
        }
      />
      {TESTIMONIALS.length > 0 && (
        <Reveal as="ul" group className="lx-quotes">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="lx-card lx-quote lx-fade" style={{ "--i": i }}>
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              <p className="lx-quote-who">
                <strong>{t.name}</strong>
                {[t.business, t.city].filter(Boolean).join(", ")}
                {t.service && <span>{serviceBySlug(t.service)?.title || t.service}</span>}
              </p>
            </li>
          ))}
        </Reveal>
      )}
    </Section>
  );
}
