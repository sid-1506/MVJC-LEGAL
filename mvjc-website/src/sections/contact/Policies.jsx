import { DISCLAIMER } from "@/config/site.js";
import SectionHead from "@/components/ui/SectionHead.jsx";

// Policy placeholders (linked from the footer and the enquiry form). Final text is pending.
export default function Policies() {
  return (
    <section className="lx-section lx-alt" id="policies" aria-labelledby="policies-title">
      <div className="lx-container lx-narrow lx-policies">
        <SectionHead id="policies-title" eyebrow="Policies." title="Policies and disclaimer">
          <p className="lx-muted">Final policy text is pending review by the founder and advisers. Until then these sections are placeholders.</p>
        </SectionHead>
        <h3 className="lx-h3">Privacy policy</h3>
        <p>[Pending: final privacy notice under the DPDP Act, 2023.]</p>
        <h3 className="lx-h3">Terms of use</h3>
        <p>[Pending: final terms of use.]</p>
        <h3 className="lx-h3">Disclaimer</h3>
        <p>{DISCLAIMER}</p>
        <h3 className="lx-h3">Cookie notice</h3>
        <p>[Pending: final cookie notice.]</p>
      </div>
    </section>
  );
}
