import Hero from "@/sections/home/Hero.jsx";
import Statement from "@/sections/home/Statement.jsx";
import Stats from "@/sections/home/Stats.jsx";
import RequirementMap from "@/sections/home/RequirementMap.jsx";
import Process from "@/sections/home/Process.jsx";
import ServicesOverview from "@/sections/home/ServicesOverview.jsx";
import Consultation from "@/sections/home/Consultation.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Stats />
      <RequirementMap />
      <Process />
      <ServicesOverview />
      <Consultation />
    </>
  );
}
