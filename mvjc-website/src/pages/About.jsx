import { PAGES } from "@/config/navigation.js";
import useSeo from "@/hooks/useSeo.js";
import PageHead from "@/components/layout/PageHead.jsx";
import CtaBand from "@/components/ui/CtaBand.jsx";
import Story from "@/sections/about/Story.jsx";
import Meaning from "@/sections/shared/Meaning.jsx";
import Pillars from "@/sections/shared/Pillars.jsx";
import Testimonials from "@/sections/shared/Testimonials.jsx";

export default function About() {
  useSeo(PAGES.about);
  return (
    <>
      <PageHead photo="about" eyebrow="About MVJC." lines={["Mastery. Vision.", "Journey. Clarity."]}>
        One team that tells you everything your business needs at the start, gets it registered and licensed, and keeps it compliant as it grows.
      </PageHead>
      <Story />
      <Meaning />
      <Pillars />
      <Testimonials />
      <CtaBand title="Talk to an expert" text="Tell us where your business is today. We will explain the next step in plain words." />
    </>
  );
}
