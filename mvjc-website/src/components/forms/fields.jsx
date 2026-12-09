import { useState } from "react";
import { Link } from "react-router-dom";
import { CONSENT_TEXT, SITE } from "@/config/site.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";

// Form building blocks shared by every form. Each field gets a visible label, an error message
// linked with aria-describedby, and aria-invalid while it is wrong (brief, section 10: form labels).

export const fieldProps = (formId, name, errors) => ({
  name,
  id: `${formId}-${name}`,
  "aria-invalid": errors[name] ? "true" : undefined,
  "aria-describedby": errors[name] ? `${formId}-${name}-err` : undefined,
});

export function FieldError({ formId, name, errors }) {
  if (!errors[name]) return null;
  return <span className="lx-field-error" id={`${formId}-${name}-err`} role="alert">{errors[name]}</span>;
}

// <Field label="Full name" name="name" ...> wraps an input, select or textarea passed as children.
export function Field({ label, optional, formId, name, errors, className = "", children }) {
  return (
    <div className={`lx-field ${className}`}>
      <label htmlFor={`${formId}-${name}`}>
        {label}
        {optional && <span className="lx-optional"> (optional)</span>}
      </label>
      {children}
      <FieldError formId={formId} name={name} errors={errors} />
    </div>
  );
}

// The consent box (brief, section 9): never pre-ticked.
export function Consent({ formId, checked, onChange, errors }) {
  return (
    <div className="lx-consent-wrap">
      <label className="lx-consent">
        <input type="checkbox" {...fieldProps(formId, "consent", errors)} checked={checked} onChange={onChange} />
        <span>
          {CONSENT_TEXT} <Link to="/privacy-policy">Privacy Policy</Link>.
        </span>
      </label>
      <FieldError formId={formId} name="consent" errors={errors} />
    </div>
  );
}

// Spam protection: a field people never see or reach. Automated form-fillers tend to fill it in;
// the server then quietly discards the enquiry (shared/enquiry.js).
export function SpamTrap({ value, onChange }) {
  return (
    <div className="lx-trap" aria-hidden="true">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
      </label>
    </div>
  );
}

// Form values plus an onChange handler that also clears the field's error.
export function useFields(initial, setErrors) {
  const [values, setValues] = useState(initial);
  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
  };
  return [values, update, setValues];
}

// What the visitor sees if sending fails: the message, then the two other ways to reach the team.
export function SendError({ status }) {
  if (status.state !== "error") return null;
  return (
    <div className="lx-status is-error" role="alert">
      <p>{status.message}</p>
      <p className="lx-status-alt">
        You can also call <a href={telHref}>{SITE.phone}</a> or{" "}
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
      </p>
    </div>
  );
}

// Moves focus to the first field with an error.
export const focusField = (formEl, name) => formEl?.querySelector(`[name="${name}"]`)?.focus();
