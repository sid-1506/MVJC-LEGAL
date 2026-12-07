import PageHead from "@/components/layout/PageHead.jsx";
import ContactDetails from "@/sections/contact/ContactDetails.jsx";
import Policies from "@/sections/contact/Policies.jsx";

export default function Contact() {
  return (
    <>
      <PageHead title="Talk To Us">
        Call, message on WhatsApp or send an enquiry. A team member responds quickly and explains the process in plain words.
      </PageHead>
      <ContactDetails />
      <Policies />
    </>
  );
}
