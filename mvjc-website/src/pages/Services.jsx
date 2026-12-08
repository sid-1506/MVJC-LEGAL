import { PAGES } from "@/config/navigation.js";
import useSeo from "@/hooks/useSeo.js";
import PageHead from "@/components/layout/PageHead.jsx";
import CtaBand from "@/components/ui/CtaBand.jsx";
import SectionHead from "@/components/ui/SectionHead.jsx";
import ServiceList from "@/sections/shared/ServiceList.jsx";
import Sectors from "@/sections/services/Sectors.jsx";
import Packages from "@/sections/services/Packages.jsx";
import Faq from "@/sections/shared/Faq.jsx";

export default function Services() {
  useSeo(PAGES.services);
  return (
    <>
      <PageHead photo="services" eyebrow="Our Services." lines={["Register. Protect.", "Comply. Grow."]}>
        Registrations, GST, trademark, FSSAI and yearly compliance under one roof. Every scope is agreed in writing before work starts, and government fees are always shown separately.
      </PageHead>
      <section className="lx-section" data-doodle-cross="left" data-doodle-checkpoint="search" data-doodle-mobile aria-labelledby="all-services-title">
        <div className="lx-container">
          <SectionHead id="all-services-title" eyebrow="What We Do." title="Seven service groups, *one accountable team*">
            <p className="lx-muted">Open a service to see what it covers. "Get Started" takes you to the enquiry form with that service already chosen.</p>
          </SectionHead>
          <ServiceList detail />
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Tell us what your business does. We will tell you what applies and what does not." />
      <Sectors />
      <Packages />
      <Faq alt />
      <CtaBand />
    </>
  );
}
