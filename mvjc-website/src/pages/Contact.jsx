import { PAGES } from "@/config/navigation.js";
import useSeo from "@/hooks/useSeo.js";
import PageHead from "@/components/layout/PageHead.jsx";
import ContactDetails from "@/sections/contact/ContactDetails.jsx";
import Policies from "@/sections/contact/Policies.jsx";

export default function Contact() {
  useSeo(PAGES.contact);
  return (
    <>
      <PageHead photo="contact" eyebrow="Contact." lines={["Talk to us."]}>
        Call, message on WhatsApp or send an enquiry. A team member responds quickly and explains the process in plain words.
      </PageHead>
      <ContactDetails />
      <Policies />
    </>
  );
}
