import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BUSINESS_TYPES, EMPTY_ENQUIRY as EMPTY, NEEDS, checkEnquiry } from "@shared/enquiry.js";
import { clearPrefill, useAppState } from "@/lib/app-state.js";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";
import { Arrow, CloseIcon } from "@/components/ui/Icons.jsx";

// The main enquiry form: Name, Phone, Email, City, Business type, What you need, Consent.
// Never PAN, Aadhaar or documents. Options and checks come from shared/enquiry.js, which the
// server uses too. A service button or the health check can prefill "What you need" through
// useOpenEnquiry(); the form then sends source "health-check" or "enquiry-form".
export default function EnquiryForm() {
  const { prefill } = useAppState();
  const [form, setForm] = useState(EMPTY);
  const [meta, setMeta] = useState({ details: "", source: "enquiry-form" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const formRef = useRef(null);
  const id = useId();

  // Apply a prefill once, then clear it from the shared state.
  useEffect(() => {
    if (!prefill) return;
    setForm((f) => ({ ...f, need: NEEDS.includes(prefill.need) ? prefill.need : f.need }));
    setMeta({ details: prefill.details || "", source: prefill.source || "enquiry-form" });
    setErrors((er) => ({ ...er, need: undefined }));
    setStatus((s) => (s.state === "done" ? { state: "idle", message: "" } : s));
    clearPrefill();
  }, [prefill]);

  // The confirmation is shorter than the form, so bring it into view and move focus to it.
  const doneRef = useRef(null);
  useEffect(() => {
    if (status.state !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "center" });
    doneRef.current.focus({ preventScroll: true });
  }, [status.state]);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...form, ...meta };
    const found = checkEnquiry(payload).errors;
    if (Object.keys(found).length) {
      setErrors(found);
      setStatus({ state: "error", message: "Please check the highlighted fields." });
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus({ state: "sending", message: "" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setForm(EMPTY);
      setMeta({ details: "", source: "enquiry-form" });
      setStatus({ state: "done", message: "Thank you. A team member will contact you soon." });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  };

  if (status.state === "done") {
    return (
      <div className="lx-form lx-form-done" id="enquiry" role="status" ref={doneRef} tabIndex={-1}>
        <RegisteredStamp text="ENQUIRY RECEIVED ✓" size={150} landed />
        <p className="lx-form-done-title">{status.message}</p>
        <p className="lx-muted">We reply by phone or WhatsApp, in plain words, with a clear next step.</p>
        <button type="button" className="lx-btn lx-btn-outline lx-btn-sm" onClick={() => setStatus({ state: "idle", message: "" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name) => ({
    name,
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined,
  });
  const error = (name) => errors[name] && <span className="lx-field-error" id={`${id}-${name}-err`} role="alert">{errors[name]}</span>;

  return (
    <form className="lx-form" id="enquiry" ref={formRef} onSubmit={submit} noValidate aria-label="Enquiry form">
      {meta.details && (
        <p className="lx-form-prefill">
          <span><strong>Added to your enquiry:</strong> {meta.details}</span>
          <button type="button" onClick={() => setMeta({ details: "", source: "enquiry-form" })} aria-label="Remove these details from the enquiry">
            <CloseIcon size={14} />
          </button>
        </p>
      )}

      <div className="lx-form-grid">
        <label className="lx-field">
          <span>Full Name</span>
          <input {...field("name")} value={form.name} onChange={update} required autoComplete="name" />
          {error("name")}
        </label>
        <label className="lx-field">
          <span>Phone / WhatsApp</span>
          <input {...field("phone")} type="tel" value={form.phone} onChange={update} required autoComplete="tel" />
          {error("phone")}
        </label>
        <label className="lx-field">
          <span>Email Address</span>
          <input {...field("email")} type="email" value={form.email} onChange={update} required autoComplete="email" />
          {error("email")}
        </label>
        <label className="lx-field">
          <span>City</span>
          <input {...field("city")} value={form.city} onChange={update} required autoComplete="address-level2" />
          {error("city")}
        </label>
        <label className="lx-field">
          <span>Business Type</span>
          <select {...field("businessType")} value={form.businessType} onChange={update} required>
            <option value="">Select</option>
            {BUSINESS_TYPES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {error("businessType")}
        </label>
        <label className="lx-field">
          <span>What You Need</span>
          <select {...field("need")} value={form.need} onChange={update} required>
            <option value="">Select</option>
            {NEEDS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {error("need")}
        </label>
      </div>

      <p className="lx-form-note">
        Please do not send PAN, Aadhaar or documents through this form. We will tell you how to share documents securely after we speak.
      </p>

      <label className="lx-consent">
        <input type="checkbox" {...field("consent")} checked={form.consent} onChange={update} />
        <span>
          I agree that MVJC may contact me about this enquiry. We collect only the details above, only to respond to you. See the{" "}
          <Link to="/contact#policies">privacy notice</Link>.
        </span>
      </label>
      {error("consent")}

      <button className="lx-btn" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : <>Send your enquiry <Arrow /></>}
      </button>

      {status.state === "error" && (
        <p className="lx-status is-error" role="alert">{status.message}</p>
      )}
    </form>
  );
}
