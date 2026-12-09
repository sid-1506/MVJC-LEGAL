import { useCallback, useEffect, useId, useRef, useState } from "react";
import { POPUP, SITE } from "@/config/site.js";
import { NEED_OPTIONS } from "@shared/enquiry.js";
import { getAppState, useAppState } from "@/lib/app-state.js";
import { readStore, writeStore } from "@/lib/storage.js";
import useEnquirySubmit from "@/hooks/useEnquirySubmit.js";
import Logo from "@/components/ui/Logo.jsx";
import Icon from "@/components/ui/Icon.jsx";
import { Consent, SendError, SpamTrap, fieldProps, FieldError, focusField, useFields } from "@/components/forms/fields.jsx";

// Callback card from an MVJC consultant. Wide screens: the card opens with its short form.
// Phones: it opens as a small note above the Call / WhatsApp bar with one button; the form unfolds
// only when the visitor asks for it.
// Timing (src/config/site.js, POPUP_INTERVAL_MS): it opens 15s after the loading screen and the
// disclaimer are done, and again 15s after each close. The countdown pauses while the tab is
// hidden, while any form field is focused, while the health check is part-way through, and while
// a menu or dialog is open. After a successful submission it never opens again (localStorage) and
// the visitor goes to the thank-you page.
const TICK = 500;
const PHONE_QUERY = "(max-width: 767px)";
const EMPTY = { name: "", phone: "", need: "", consent: false, company_website: "" };
const isFormField = (el) => !!el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName);

export default function AgentPopup() {
  const { ready, cleared } = useAppState();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [mode, setMode] = useState("full"); // full (wide screens) | teaser (phone, small note) | expanded (phone, form open)
  const [typing, setTyping] = useState(true);
  const [finished, setFinished] = useState(() => readStore(POPUP.storageKey) === "1");
  const { status, errors, setErrors, submit } = useEnquirySubmit("agent-popup");
  const [form, update, setForm] = useFields(EMPTY, setErrors);
  const dialogRef = useRef(null);
  const returnFocus = useRef(null);
  const id = useId().replace(/:/g, "");

  // Countdown. It only runs down while nothing else needs the visitor's attention.
  useEffect(() => {
    if (!ready || !cleared || open || finished) return;
    let remaining = POPUP.intervalMs;
    const timer = setInterval(() => {
      const html = document.documentElement.classList;
      const busy =
        document.hidden || getAppState().healthBusy || isFormField(document.activeElement) || html.contains("lx-menu-open") || html.contains("lx-dialog-open");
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
  }, [ready, cleared, open, finished]);

  // On open: move focus into the card, then show the message after the "typing…" indicator.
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
      const back = returnFocus.current;
      if (back && document.contains(back) && back !== document.body) back.focus({ preventScroll: true });
    }, 230);
  }, [setErrors]);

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

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await submit(form);
    if (result.ok) {
      writeStore(POPUP.storageKey, "1");
      setForm(EMPTY);
      setFinished(true);
      setOpen(false);
    } else if (result.firstError) {
      focusField(dialogRef.current, result.firstError);
    }
  };

  if (!open) return null;
  const teaser = mode === "teaser";
  const p = (name) => fieldProps(id, name, errors);

  return (
    <div
      ref={dialogRef}
      className={`lx-popup is-${mode} ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-msg`}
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
          <Icon name="close" size={18} />
        </button>
      </div>

      <div className="lx-popup-body">
        {/* The message keeps its place while the dots show, so the card never changes height. */}
        <div className="lx-popup-msg">
          <p id={`${id}-msg`} className={typing ? "is-waiting" : ""}>{POPUP.message}</p>
          {typing && <span className="lx-typing" aria-hidden="true"><i /><i /><i /></span>}
        </div>

        {mode !== "full" && (
          <div className="lx-popup-fold lx-popup-cta" {...(teaser ? {} : { inert: "" })}>
            <div>
              <button type="button" className="lx-btn lx-btn-gold lx-popup-open" onClick={() => setMode("expanded")} aria-expanded={!teaser} aria-controls={`${id}-panel`}>
                Fill the form <Icon name="chevronDown" size={14} />
              </button>
            </div>
          </div>
        )}

        <div id={`${id}-panel`} className="lx-popup-fold lx-popup-panel" {...(teaser ? { inert: "" } : {})}>
          <div>
            <form className="lx-popup-form" onSubmit={onSubmit} noValidate>
              <div className="lx-field">
                <label htmlFor={`${id}-name`}>Your name</label>
                <input {...p("name")} value={form.name} onChange={update} autoComplete="name" required />
                <FieldError formId={id} name="name" errors={errors} />
              </div>
              <div className="lx-field">
                <label htmlFor={`${id}-phone`}>Mobile number</label>
                <input {...p("phone")} type="tel" inputMode="numeric" placeholder="10-digit mobile number" value={form.phone} onChange={update} autoComplete="tel-national" required />
                <FieldError formId={id} name="phone" errors={errors} />
              </div>
              <div className="lx-field">
                <label htmlFor={`${id}-need`}>Service</label>
                <select {...p("need")} value={form.need} onChange={update} required>
                  <option value="">Select a service</option>
                  {NEED_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
                <FieldError formId={id} name="need" errors={errors} />
              </div>
              <SpamTrap value={form.company_website} onChange={update} />
              <Consent formId={id} checked={form.consent} onChange={update} errors={errors} />
              <button className="lx-btn lx-btn-gold lx-popup-send" type="submit" disabled={status.state === "sending"}>
                {status.state === "sending" ? "Sending…" : <>Request a call back <Icon name="arrowUpRight" size={16} /></>}
              </button>
              <SendError status={status} />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
