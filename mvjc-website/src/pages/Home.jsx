import Hero from "@/sections/home/Hero.jsx";
import TrustStrip from "@/sections/home/TrustStrip.jsx";
import Intro from "@/sections/home/Intro.jsx";
import Journeys from "@/sections/home/Journeys.jsx";
import WhatWeDo from "@/sections/home/WhatWeDo.jsx";
import Approach from "@/sections/home/Approach.jsx";
import WhyChoose from "@/sections/home/WhyChoose.jsx";
import Audiences from "@/sections/home/Audiences.jsx";
import Testimonials from "@/sections/home/Testimonials.jsx";
import StartHere from "@/sections/home/StartHere.jsx";
import LatestResources from "@/sections/home/LatestResources.jsx";
import FinalCta from "@/sections/home/FinalCta.jsx";

// Home, in the brief's order (section 3), laid out like the client's reference: every section sits
// on one large light canvas, each opening with a pill label and a large two-tone heading.
// Sections without content yet (figures, testimonials, articles) render nothing.
export default function Home() {
  return (
    <div className="lx-canvas">
      <Hero />
      <TrustStrip />
      <Intro />
      <Journeys />
      <WhatWeDo />
      <Approach />
      <WhyChoose />
      <Audiences />
      <Testimonials />
      <StartHere />
      <LatestResources />
      <FinalCta />
    </div>
  );
}
