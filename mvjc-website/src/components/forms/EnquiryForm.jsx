import { useState } from "react";
import { Link } from "react-router-dom";
import { BUSINESS_TYPES, EMPTY_ENQUIRY as EMPTY, NEEDS } from "@shared/enquiry.js";

// Only the fields the brief allows (Section 4.4). Never PAN, Aadhaar or documents.
// The options and the server-side checks both come from shared/enquiry.js.

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setForm(EMPTY);
      setStatus({ state: "done", message: "Thank you. A team member will contact you soon." });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  };

  return (
    <form className="lx-form" onSubmit={submit} noValidate>
      <div className="lx-form-grid">
        <label className="lx-field">
          <span>Full Name</span>
          <input name="name" value={form.name} onChange={update} required autoComplete="name" />
        </label>
        <label className="lx-field">
          <span>Phone / WhatsApp</span>
          <input name="phone" type="tel" value={form.phone} onChange={update} required autoComplete="tel" />
        </label>
        <label className="lx-field">
          <span>Email Address</span>
          <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
        </label>
        <label className="lx-field">
          <span>City</span>
          <input name="city" value={form.city} onChange={update} required autoComplete="address-level2" />
        </label>
        <label className="lx-field">
          <span>Business Type</span>
          <select name="businessType" value={form.businessType} onChange={update} required>
            <option value="">Select</option>
            {BUSINESS_TYPES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="lx-field">
          <span>Select Service</span>
          <select name="need" value={form.need} onChange={update} required>
            <option value="">Select</option>
            {NEEDS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="lx-form-note">
        Please do not send PAN, Aadhaar or documents through this form. We will tell you how to share documents securely after we speak.
      </p>

      <label className="lx-consent">
        <input type="checkbox" name="consent" checked={form.consent} onChange={update} />
        <span>
          I agree that MVJC may contact me about this enquiry. We collect only the details above, only to respond to you. See the{" "}
          <Link to="/contact#policies">privacy notice</Link>.
        </span>
      </label>

      <button className="lx-btn" type="submit" disabled={status.state === "sending" || !form.consent}>
        {status.state === "sending" ? "Sending..." : <>Send your enquiry <span aria-hidden="true">↗</span></>}
      </button>

      {status.message && (
        <p className={`lx-status ${status.state === "error" ? "is-error" : "is-ok"}`} role="status">
          {status.message}
        </p>
      )}
    </form>
  );
}
