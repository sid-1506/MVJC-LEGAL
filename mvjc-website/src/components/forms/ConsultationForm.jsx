import { useId, useRef } from "react";
import { FOOTER_DISCLAIMER, SITE } from "@/config/site.js";
import { CONSULT_MODES, CONSULT_SLOTS, EMPTY_ENQUIRY, NEED_OPTIONS, todayInIndia } from "@shared/enquiry.js";
import useEnquirySubmit from "@/hooks/useEnquirySubmit.js";
import Icon from "@/components/ui/Icon.jsx";
import { Consent, Field, FieldError, SendError, SpamTrap, fieldProps, focusField, useFields } from "@/components/forms/fields.jsx";

// "Get a Consultation" (brief, section 6): the visitor picks a date, a part of the day and how
// they would like to talk; the team confirms the slot. An office visit is offered only once the
// office address is on the site.
const MODES = CONSULT_MODES.filter((m) => m !== "Office visit" || SITE.address);
const MODE_ICONS = { "Phone call": "phone", "Video call": "video", "Office visit": "pin" };
const addDays = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);

function Choice({ formId, name, legend, options, value, onChange, errors, icons }) {
  return (
    <fieldset className="lx-choice" aria-describedby={errors[name] ? `${formId}-${name}-err` : undefined}>
      <legend>{legend}</legend>
      <div className="lx-choice-row">
        {options.map((o, i) => (
          <label key={o} className="lx-choice-item">
            <input type="radio" name={name} id={i === 0 ? `${formId}-${name}` : undefined} value={o} checked={value === o} onChange={onChange} />
            <span>
              {icons && <Icon name={icons[o]} size={18} />}
              {o}
            </span>
          </label>
        ))}
      </div>
      <FieldError formId={formId} name={name} errors={errors} />
    </fieldset>
  );
}

export default function ConsultationForm() {
  const formId = useId().replace(/:/g, "");
  const formRef = useRef(null);
  const today = todayInIndia();
  const { status, errors, setErrors, submit } = useEnquirySubmit("consultation");
  const [values, update] = useFields({ ...EMPTY_ENQUIRY, company_website: "" }, setErrors);
  const p = (name) => fieldProps(formId, name, errors);
  const f = { formId, errors };

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await submit(values);
    if (!result.ok && result.firstError) focusField(formRef.current, result.firstError);
  };

  return (
    <form id="consultation-form" ref={formRef} className="lx-form" onSubmit={onSubmit} noValidate aria-label="Consultation booking form">
      <div className="lx-form-grid">
        <Field label="Full name" name="name" {...f}>
          <input {...p("name")} value={values.name} onChange={update} autoComplete="name" required />
        </Field>
        <Field label="Phone number" name="phone" {...f}>
          <input {...p("phone")} type="tel" inputMode="numeric" placeholder="10-digit mobile number" value={values.phone} onChange={update} autoComplete="tel-national" required />
        </Field>
        <Field label="Email" name="email" {...f}>
          <input {...p("email")} type="email" value={values.email} onChange={update} autoComplete="email" required />
        </Field>
        <Field label="Service needed" name="need" {...f}>
          <select {...p("need")} value={values.need} onChange={update} required>
            <option value="">Select a service</option>
            {NEED_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field label="Preferred date" name="date" {...f}>
          <input {...p("date")} type="date" min={today} max={addDays(today, 90)} value={values.date} onChange={update} required />
        </Field>
      </div>
      <Choice formId={formId} name="slot" legend="Preferred time" options={CONSULT_SLOTS} value={values.slot} onChange={update} errors={errors} />
      <Choice formId={formId} name="mode" legend="How would you like to talk?" options={MODES} value={values.mode} onChange={update} errors={errors} icons={MODE_ICONS} />
      <Field label="Anything we should know first?" optional name="message" {...f}>
        <textarea {...p("message")} rows={3} value={values.message} onChange={update} maxLength={600} />
      </Field>
      <SpamTrap value={values.company_website} onChange={update} />
      <Consent formId={formId} checked={values.consent} onChange={update} errors={errors} />
      <button className="lx-btn lx-btn-gold lx-form-send" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : <>Request this slot <Icon name="arrowUpRight" size={18} /></>}
      </button>
      <SendError status={status} />
      <p className="lx-form-disclaimer">{FOOTER_DISCLAIMER}</p>
    </form>
  );
}
