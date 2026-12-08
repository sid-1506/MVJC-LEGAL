import { startTransition, useEffect, useState } from "react";
import { PAGES } from "@/config/navigation.js";
import useSeo from "@/hooks/useSeo.js";
import CtaBand from "@/components/ui/CtaBand.jsx";
import Hero from "@/sections/home/Hero.jsx";
import HealthCheck from "@/sections/home/HealthCheck.jsx";
import TrustMarquee from "@/sections/home/TrustMarquee.jsx";
import Statement from "@/sections/home/Statement.jsx";
import ServicesOverview from "@/sections/home/ServicesOverview.jsx";
import SkipIt from "@/sections/home/SkipIt.jsx";
import Process from "@/sections/home/Process.jsx";
import MovingBand from "@/sections/home/MovingBand.jsx";
import Consultation from "@/sections/home/Consultation.jsx";
import Meaning from "@/sections/shared/Meaning.jsx";
import Pillars from "@/sections/shared/Pillars.jsx";
import Faq from "@/sections/shared/Faq.jsx";
import Testimonials from "@/sections/shared/Testimonials.jsx";

// Home. A dark photograph on top, then the About block and the services as photo cards, as in
// the reference layout; the rest of the page follows in the same language. A "Talk to an expert"
// band follows every two or three sections.
// The hero and the About block render first. Everything below follows straight after the first
// paint as a transition, which React renders in small slices, so a long page never blocks the
// first screen or the visitor's first tap.
export default function Home() {
  useSeo(PAGES.home);
  const [below, setBelow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => startTransition(() => setBelow(true)), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Hero />
      <Statement />
      {below && (
        <>
          <ServicesOverview />
          <TrustMarquee />
          <HealthCheck />
          <SkipIt />
          <CtaBand />
          <Meaning />
          <Process />
          <Pillars />
          <CtaBand title="Not sure where to start?" text="Tell us about your business and we will map what it needs, in the right order." />
          <Testimonials />
          <MovingBand />
          <Faq />
          <CtaBand title="Prefer to speak first?" text="Call or message us now, or send the form below and we will call you back." />
          <Consultation />
        </>
      )}
    </>
  );
}
