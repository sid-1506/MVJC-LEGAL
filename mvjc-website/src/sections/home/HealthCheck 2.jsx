import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { WHATSAPP_MESSAGES } from "@/config/site.js";
import { NOT_SURE } from "@shared/enquiry.js";
import { serviceBySlug } from "@/data/catalogue.js";
import { HEALTH_CHECK, RISK_LEVELS } from "@/data/home.js";
import { setHealthBusy } from "@/lib/app-state.js";
import { whatsappHref } from "@/lib/contact-links.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import Icon from "@/components/ui/Icon.jsx";

const SWAP_MS = 180;
const applies = (q, answers) => !q.askIf || answers[q.askIf.id] === q.askIf.answer;

// "Check your business": a few Yes / No questions, one at a time, then a short result with the
// services that may help. Nothing is stored: the answers live in this component and are passed on
// to the enquiry form or a WhatsApp message only if the visitor asks.
export default function HealthCheck() {
  const [answers, setAnswers] = useState({});
  const [leaving, setLeaving] = useState(false);
  const openEnquiry = useOpenEnquiry();

  const asked = HEALTH_CHECK.filter((q) => applies(q, answers));
  const current = asked.find((q) => answers[q.id] === undefined);
  const answered = asked.filter((q) => answers[q.id] !== undefined);
  const started = answered.length > 0;

  // Tell the agent popup to wait while the check is part-way through.
  useEffect(() => {
    setHealthBusy(started && !!current);
    return () => setHealthBusy(false);
  }, [started, current]);

  const answer = (value) => {
    if (leaving || !current) return;
    const id = current.id;
    setLeaving(true);
    setTimeout(() => {
      setAnswers((a) => ({ ...a, [id]: value }));
      setLeaving(false);
    }, SWAP_MS);
  };
  const reset = () => setAnswers({});

  const gaps = asked.filter((q) => q.gapWhen && answers[q.id] === q.gapWhen);
  const services = [...new Set(gaps.map((q) => q.service))].map(serviceBySlug).filter(Boolean);
  const risk = RISK_LEVELS.find((r) => gaps.length <= r.max);
  const summary = answered.map((q) => `${q.label}: ${answers[q.id] === "yes" ? "Yes" : "No"}`);
  const needed = services.length ? services.map((s) => s.title).join(", ") : "a yearly compliance review";
  const waMessage = WHATSAPP_MESSAGES.healthCheck.replace("{answers}", summary.map((l) => `• ${l}`).join("\n")).replace("{services}", needed);
  const consult = () =>
    openEnquiry({
      need: services[0]?.title || NOT_SURE,
      details: `Health check. ${summary.join("; ")}. May need: ${needed}.`,
      source: "health-check",
    });

  return (
    <div className="lx-card lx-health">
      <div className="lx-progress" role="progressbar" aria-label="Health check progress" aria-valuemin={0} aria-valuemax={asked.length} aria-valuenow={answered.length}>
        <span style={{ transform: `scaleX(${answered.length / asked.length})` }} />
      </div>

      {current ? (
        <div className={`lx-health-q ${leaving ? "is-leaving" : ""}`} key={current.id}>
          <p className="lx-health-count">Question {answered.length + 1} of {asked.length}</p>
          <p className="lx-health-text" aria-live="polite">{current.question}</p>
          <div className="lx-health-answers">
            <button type="button" className="lx-btn lx-btn-outline" onClick={() => answer("yes")}>Yes</button>
            <button type="button" className="lx-btn lx-btn-outline" onClick={() => answer("no")}>No</button>
          </div>
          {started && (
            <button type="button" className="lx-text-btn" onClick={reset}>Start again</button>
          )}
        </div>
      ) : (
        <div className="lx-health-q" role="status">
          <p className="lx-health-count">Your result</p>
          <p className="lx-health-text">{services.length ? "You may need:" : "No gaps found in your answers."}</p>
          {services.length > 0 && (
            <ul className="lx-chips">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className="lx-chip is-link" to={s.path}>{s.title}</Link>
                </li>
              ))}
            </ul>
          )}
          <div className={`lx-risk is-${risk.key}`}>
            <p className="lx-risk-label">
              Attention needed: <strong>{risk.label}</strong>
            </p>
            <div className="lx-risk-track" role="meter" aria-label="Attention needed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(risk.fill * 100)} aria-valuetext={risk.label}>
              <span style={{ transform: `scaleX(${risk.fill})` }} />
            </div>
            <p className="lx-muted">{risk.text} This is a general indicator, not professional advice.</p>
          </div>
          <div className="lx-actions">
            <button type="button" className="lx-btn lx-btn-ink" onClick={consult}>
              Get a consultation <Icon name="arrowUpRight" size={18} />
            </button>
            <a className="lx-btn lx-btn-outline" href={whatsappHref(waMessage)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Ask on WhatsApp
            </a>
          </div>
          <button type="button" className="lx-text-btn" onClick={reset}>Start again</button>
        </div>
      )}
    </div>
  );
}
