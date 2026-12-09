import { useId, useRef } from "react";
import { NEED_OPTIONS } from "@shared/enquiry.js";
import useEnquirySubmit from "@/hooks/useEnquirySubmit.js";
import Icon from "@/components/ui/Icon.jsx";
import { Consent, Field, SendError, SpamTrap, fieldProps, focusField, useFields } from "@/components/forms/fields.jsx";

// The short form in the hero (brief, section 3.1): name, phone and the service needed.
export default function QuickEnquiry({ title, text }) {
  const formId = useId().replace(/:/g, "");
  const formRef = useRef(null);
  const { status, errors, setErrors, submit } = useEnquirySubmit("quick-enquiry");
  const [values, update] = useFields({ name: "", phone: "", need: "", consent: false, company_website: "" }, setErrors);
  const p = (name) => fieldProps(formId, name, errors);
  const f = { formId, errors };

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await submit(values);
    if (!result.ok && result.firstError) focusField(formRef.current, result.firstError);
  };

  return (
    <form ref={formRef} className="lx-form lx-quick" onSubmit={onSubmit} noValidate aria-labelledby={`${formId}-title`}>
      <div className="lx-form-head">
        <h2 id={`${formId}-title`} className="lx-form-title">{title}</h2>
        {text && <p className="lx-form-text">{text}</p>}
      </div>
      <div className="lx-form-grid is-single">
        <Field label="Full name" name="name" {...f}>
          <input {...p("name")} value={values.name} onChange={update} autoComplete="name" required />
        </Field>
        <Field label="Phone number" name="phone" {...f}>
          <input {...p("phone")} type="tel" inputMode="numeric" placeholder="10-digit mobile number" value={values.phone} onChange={update} autoComplete="tel-national" required />
        </Field>
        <Field label="Service needed" name="need" {...f}>
          <select {...p("need")} value={values.need} onChange={update} required>
            <option value="">Select a service</option>
            {NEED_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <SpamTrap value={values.company_website} onChange={update} />
      <Consent formId={formId} checked={values.consent} onChange={update} errors={errors} />
      <button className="lx-btn lx-btn-ink lx-form-send" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : <>Request a call back <Icon name="arrowUpRight" size={18} /></>}
      </button>
      <SendError status={status} />
    </form>
  );
}
