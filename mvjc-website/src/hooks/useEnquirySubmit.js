import { useCallback, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { checkEnquiry } from "@shared/enquiry.js";
import { track } from "@/lib/track.js";

// Sends one enquiry to POST /api/enquiry. Checks it first with the same rules as the server
// (shared/enquiry.js), adds the page it was sent from, and on success records the conversion
// and opens the thank-you page (brief, sections 6 and 7).
// Returns { status, errors, setErrors, submit(values) }; submit resolves to true on success.
// status.state: "idle" | "sending" | "error"
export default function useEnquirySubmit(source, { redirect = true } = {}) {
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const submit = useCallback(
    async (values) => {
      const payload = { source, ...values, page: pathname };
      const found = checkEnquiry(payload).errors;
      if (Object.keys(found).length) {
        setErrors(found);
        setStatus({ state: "error", message: "Please check the highlighted fields." });
        return { ok: false, firstError: Object.keys(found)[0] };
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
          throw new Error(data.error || "Something went wrong. Please try again, or call or WhatsApp us.");
        }
        track("generate_lead", { form: payload.source, service: payload.need, page: pathname });
        setStatus({ state: "idle", message: "" });
        if (redirect) navigate("/thank-you", { state: { from: pathname, need: payload.need } });
        return { ok: true };
      } catch (err) {
        setStatus({ state: "error", message: err.message });
        return { ok: false };
      }
    },
    [source, pathname, navigate, redirect]
  );

  return { status, errors, setErrors, submit };
}
