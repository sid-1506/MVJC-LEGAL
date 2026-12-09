import { useEffect, useId, useRef } from "react";
import { FOOTER_DISCLAIMER } from "@/config/site.js";
import { BUSINESS_TYPES, CONTACT_TIMES, EMPTY_ENQUIRY, NEEDS, NEED_OPTIONS } from "@shared/enquiry.js";
import { clearPrefill, useAppState } from "@/lib/app-state.js";
import useEnquirySubmit from "@/hooks/useEnquirySubmit.js";
import Icon from "@/components/ui/Icon.jsx";
import { Consent, Field, SendError, SpamTrap, fieldProps, focusField, useFields } from "@/components/forms/fields.jsx";

// The enquiry form.
//   variant "short": Name, Phone, Email, City, Service needed, consent (Home, category, service and
//                    journey pages; brief, sections 3.11 and 5)
//   variant "full":  adds Business type, Preferred contact time and a message (Contact page; brief, section 6)
// `need` preselects the service (a service page passes its own name). A button elsewhere on the page,
// or the health check, can also prefill it through useOpenEnquiry(). On success the visitor goes to
// the thank-you page. Never PAN, Aadhaar or documents.
export default function EnquiryForm({ variant = "short", id = "enquiry", title, text, need = "", tone = "light", headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const full = variant === "full";
  const { prefill } = useAppState();
  const formId = useId().replace(/:/g, "");
  const formRef = useRef(null);
  const source = useRef(full ? "contact-form" : "enquiry-form");
  const details = useRef("");
  const { status, errors, setErrors, submit } = useEnquirySubmit(full ? "contact-form" : "enquiry-form");
  const [values, update, setValues] = useFields({ ...EMPTY_ENQUIRY, need, company_website: "" }, setErrors);

  // A prefill from elsewhere on the page (service button, health check): apply once, then clear it.
  useEffect(() => {
    if (!prefill) return;
    if (NEEDS.includes(prefill.need)) setValues((v) => ({ ...v, need: prefill.need }));
    if (!full && prefill.source) source.current = prefill.source;
    details.current = prefill.details || "";
    clearPrefill();
  }, [prefill, full, setValues]);

  // The dropdown lists the eight categories; a preselected service name is added on top.
  const options = values.need && !NEED_OPTIONS.includes(values.need) ? [values.need, ...NEED_OPTIONS] : NEED_OPTIONS;

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await submit({ ...values, source: source.current, details: details.current });
    if (!result.ok && result.firstError) focusField(formRef.current, result.firstError);
  };

  const p = (name) => fieldProps(formId, name, errors);
  const f = { formId, errors };

  return (
    <form id={id} data-enquiry ref={formRef} className={`lx-form is-${tone} ${full ? "is-full" : ""}`} onSubmit={onSubmit} noValidate aria-labelledby={title ? `${formId}-title` : undefined}>
      {title && (
        <div className="lx-form-head">
          <Heading id={`${formId}-title`} className="lx-form-title">{title}</Heading>
          {text && <p className="lx-form-text">{text}</p>}
        </div>
      )}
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
        <Field label="City" name="city" {...f}>
          <input {...p("city")} value={values.city} onChange={update} autoComplete="address-level2" required />
        </Field>
        {full && (
          <Field label="Business type" name="businessType" {...f}>
            <select {...p("businessType")} value={values.businessType} onChange={update} required>
              <option value="">Select</option>
              {BUSINESS_TYPES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        )}
        <Field label="Service needed" name="need" {...f}>
          <select {...p("need")} value={values.need} onChange={update} required>
            <option value="">Select a service</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        {full && (
          <Field label="Preferred contact time" optional name="contactTime" {...f}>
            <select {...p("contactTime")} value={values.contactTime} onChange={update}>
              <option value="">Any</option>
              {CONTACT_TIMES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        )}
        {full && (
          <Field label="Message" optional name="message" className="is-wide" {...f}>
            <textarea {...p("message")} rows={4} value={values.message} onChange={update} maxLength={600} />
          </Field>
        )}
      </div>
      <SpamTrap value={values.company_website} onChange={update} />
      <Consent formId={formId} checked={values.consent} onChange={update} errors={errors} />
      <button className="lx-btn lx-btn-ink lx-form-send" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : <>Send enquiry <Icon name="arrowUpRight" size={18} /></>}
      </button>
      <SendError status={status} />
      <p className="lx-form-disclaimer">{FOOTER_DISCLAIMER}</p>
    </form>
  );
}
