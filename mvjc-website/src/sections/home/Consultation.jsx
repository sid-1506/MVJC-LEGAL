import Reveal from "@/components/ui/Reveal.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";

// 7. Free consultation: heading on the left, enquiry form on the right.
export default function Consultation() {
  return (
    <section className="lx-consult" id="consult">
      <div className="lx-container lx-consult-grid">
        <Reveal>
          <h2 className="lx-h2">Schedule A Free Consultation With Our Team</h2>
          <p className="lx-muted">
            Take the first step towards setting up or growing your business. Tell us a little about it, and a team member will call you back with a clear next step, with no jargon.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
