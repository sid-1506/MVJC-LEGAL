import PageHead from "@/components/layout/PageHead.jsx";
import ServiceGroups from "@/sections/services/ServiceGroups.jsx";
import Sectors from "@/sections/services/Sectors.jsx";
import Packages from "@/sections/services/Packages.jsx";

export default function Services() {
  return (
    <>
      <PageHead title="Our Services">
        Setup, licences and compliance under one roof. Every scope is agreed in writing before work starts, and government fees are always shown separately.
      </PageHead>
      <ServiceGroups />
      <Sectors />
      <Packages />
    </>
  );
}
