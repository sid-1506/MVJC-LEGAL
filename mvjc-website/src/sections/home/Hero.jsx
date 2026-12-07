import { useRef } from "react";
import { Link } from "react-router-dom";
import Laurel from "@/components/ui/Laurel.jsx";
import useScrollParallax from "@/hooks/useScrollParallax.js";

// Subtle parallax: the statue drifts up and the big word slides as you scroll.
const PARALLAX = {
  "--lx-py": (y) => `${y * -0.06}px`,
  "--lx-px": (y) => `${y * 0.12}px`,
};

// 1. Hero: headline, call to action, and the framed bronze Lady Justice.
export default function Hero() {
  const stageRef = useRef(null);
  useScrollParallax(stageRef, PARALLAX);

  return (
    <section className="lx-hero">
      <div className="lx-container lx-hero-head">
        <h1 className="lx-title lx-rise">
          From Business Formation <br className="lx-br" />
          To Business Growth
        </h1>
        <p className="lx-sub lx-rise" style={{ animationDelay: "120ms" }}>
          We help entrepreneurs and companies set up, license and run their business compliantly, from the first registration to long-term growth, with one accountable team.
        </p>
        <Link to="/contact" className="lx-btn lx-rise" style={{ animationDelay: "220ms" }}>
          Book a Free Consultation <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="lx-container lx-stage" ref={stageRef}>
        <div className="lx-frame" aria-hidden="true" />
        <div className="lx-bigword" aria-hidden="true">MVJC</div>
        <div className="lx-statue-wrap">
          <img
            className="lx-statue"
            src="/images/lady-justice.webp"
            width="1000"
            height="1064"
            fetchpriority="high"
            decoding="async"
            alt="Bronze statue of Lady Justice, blindfolded, holding the scales"
          />
        </div>

        <p className="lx-side lx-side-left">
          <strong>One</strong> Relationship Manager for setup, licences and compliance, with specialist desks for <strong>7</strong> regulated sectors.
        </p>
        <div className="lx-side lx-side-right">
          <Laurel>One Accountable Team</Laurel>
          <Laurel>Transparent Fees</Laurel>
        </div>
      </div>
    </section>
  );
}
