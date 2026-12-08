import { useCallback, useEffect, useId, useRef, useState } from "react";
import { POPUP, SITE } from "@/config/site.js";
import { NEEDS, checkEnquiry } from "@shared/enquiry.js";
import { getAppState, useAppState } from "@/lib/app-state.js";
import Logo from "@/components/ui/Logo.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";
import { Arrow, ChevronDown, CloseIcon } from "@/components/ui/Icons.jsx";

// Callback card from an MVJC consultant: a dark hairline card, like the question box in the hero.
// Wide screens: the card opens with its short form. Phones: it opens as a small note above the
// Call / WhatsApp bar with one button; the form unfolds only when the visitor asks for it.
// Timing (src/config/site.js, POPUP_INTERVAL_MS): it opens 15s after the loading screen
// finishes and again 15s after each close. The countdown pauses while the tab is hidden, while
// any form field is focused, while the health check is part-way through, and while the mobile
// menu is open. After a successful submission it never opens again (localStorage).
const EMPTY = { name: "", phone: "", need: "", consent: false };
const TICK = 500;
const PHONE_QUERY = "(max-width: 767px)";

const alreadySubmitted = () => {
  try {
    return localStorage.getItem(POPUP.storageKey) === "1";
  } catch {
    return false;
  }
};

const isFormField = (el) => !!el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName);

export default function AgentPopup() {
  const { ready } = useAppState();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [mode, setMode] = useState("full"); // full (wide screens) | teaser (phone, small note) | expanded (phone, form open)
  const [typing, setTyping] = useState(true);
  const [finished, setFinished] = useState(alreadySubmitted);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const dialogRef = useRef(null);
  const returnFocus = useRef(null);
  const id = useId();

  // Countdown. It only runs down while nothing else needs the visitor's attention.
  useEffect(() => {
    if (!ready || open || finished) return;
    let remaining = POPUP.intervalMs;
    const timer = setInterval(() => {
      const busy =
        document.hidden ||
        getAppState().healthBusy ||
        isFormField(document.activeElement) ||
        document.documentElement.classList.contains("lx-menu-open");
      if (busy) return;
      remaining -= TICK;
      if (remaining <= 0) {
        clearInterval(timer);
        returnFocus.current = document.activeElement;
        setMode(window.matchMedia(PHONE_QUERY).matches ? "teaser" : "full");
        setTyping(true);
        setOpen(true);
      }
    }, TICK);
    return () => clearInterval(timer);
  }, [ready, open, finished]);

  // On open: move focus into the dialog, then show the message after the "typing…" indicator.
  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus({ preventScroll: true });
    const t = setTimeout(() => setTyping(false), POPUP.typingMs);
    return () => clearTimeout(t);
  }, [open]);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setOpen(false);
      setErrors({});
      if (status.state === "done") setFinished(true);
      const back = returnFocus.current;
      if (back && document.contains(back) && back !== document.body) back.focus({ preventScroll: true });
    }, 230);
  }, [status.state]);

  // Phone: once the form has unfolded, put the cursor in its first field.
  useEffect(() => {
    if (mode === "expanded") dialogRef.current?.querySelector('[name="name"]')?.focus({ preventScroll: true });
  }, [mode]);

  // Esc closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...form, source: "agent-popup" };
    const found = checkEnquiry(payload).errors;
    if (Object.keys(found).length) {
      setErrors(found);
      dialogRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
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
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      try {
        localStorage.setItem(POPUP.storageKey, "1");
      } catch {
        /* private mode: the popup may show again in a later visit */
      }
      setStatus({ state: "done", message: "Thank you. Our expert will call you back shortly." });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  };

  if (!open) return null;
  const done = status.state === "done";
  const teaser = mode === "teaser";
  const field = (name) => ({
    name,
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined,
  });
  const error = (name) => errors[name] && <span className="lx-field-error" id={`${id}-${name}-err`} role="alert">{errors[name]}</span>;

  return (
    <div
      ref={dialogRef}
      className={`lx-popup lx-on-dark is-${mode} ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${id}-title`}
      aria-describedby={done ? undefined : `${id}-msg`}
      tabIndex={-1}
    >
      <div className="lx-popup-head">
        <span className="lx-popup-avatar">
          <Logo variant="icon-gold" decorative />
          <span className="lx-popup-online" aria-hidden="true" />
        </span>
        <div>
          <p className="lx-popup-name" id={`${id}-title`}>{SITE.shortName} Consultant</p>
          <p className="lx-popup-status">Online now</p>
        </div>
        <button type="button" className="lx-popup-close" onClick={close} aria-label="Close chat">
          <CloseIcon />
        </button>
      </div>

      <div className="lx-popup-body">
        {done ? (
          <div className="lx-popup-done" role="status">
            <RegisteredStamp text="ENQUIRY RECEIVED ✓" size={128} tone="gold" landed />
            <p>{status.message}</p>
            <button type="button" className="lx-btn lx-btn-outline lx-btn-sm" onClick={close}>Close</button>
          </div>
        ) : (
          <>
            {/* The message keeps its place while the dots show, so the card never changes height. */}
            <div className="lx-popup-msg">
              <p id={`${id}-msg`} className={typing ? "is-waiting" : ""}>{POPUP.message}</p>
              {typing && <span className="lx-typing" aria-hidden="true"><i /><i /><i /></span>}
            </div>

            {mode !== "full" && (
              <div className="lx-popup-fold lx-popup-cta" {...(teaser ? {} : { inert: "" })}>
                <div>
                  <button type="button" className="lx-btn lx-btn-gold lx-popup-open" onClick={() => setMode("expanded")} aria-expanded={!teaser} aria-controls={`${id}-panel`}>
                    Fill the form <ChevronDown className="lx-popup-open-icon" />
                  </button>
                </div>
              </div>
            )}

            <div id={`${id}-panel`} className="lx-popup-fold lx-popup-panel" {...(teaser ? { inert: "" } : {})}>
              <div>
                <form className="lx-popup-form" onSubmit={submit} noValidate>
                  <label className="lx-field">
                    <span>Your name</span>
                    <input {...field("name")} value={form.name} onChange={update} autoComplete="name" required />
                    {error("name")}
                  </label>
                  <label className="lx-field">
                    <span>Mobile number</span>
                    <input {...field("phone")} type="tel" inputMode="numeric" placeholder="10-digit mobile number" value={form.phone} onChange={update} autoComplete="tel-national" required />
                    {error("phone")}
                  </label>
                  <label className="lx-field">
                    <span>Service</span>
                    <select {...field("need")} value={form.need} onChange={update} required>
                      <option value="">Select a service</option>
                      {NEEDS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    {error("need")}
                  </label>
                  <label className="lx-consent">
                    <input type="checkbox" {...field("consent")} checked={form.consent} onChange={update} />
                    <span>I agree that {SITE.shortName} may call or message me about this enquiry.</span>
                  </label>
                  {error("consent")}
                  <button className="lx-btn lx-btn-gold lx-popup-send" type="submit" disabled={status.state === "sending"}>
                    {status.state === "sending" ? "Sending…" : <>Request a call back <Arrow /></>}
                  </button>
                  {status.state === "error" && <p className="lx-status is-error" role="alert">{status.message}</p>}
                </form>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
