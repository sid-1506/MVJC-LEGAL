import { useEffect, useId, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE, SERVICES } from "@/config/site.js";
import { serviceWhatsappHref } from "@/lib/contact-links.js";
import { pad2 } from "@/lib/format.js";
import useOpenEnquiry from "@/hooks/useOpenEnquiry.js";
import Reveal from "@/components/ui/Reveal.jsx";
import Doodle from "@/components/ui/Doodle.jsx";
import { Arrow, WhatsAppIcon } from "@/components/ui/Icons.jsx";

// Services as a numbered list (01., 02., ...) separated by thin lines. Tapping a row opens it:
// description, sub-service chips, a small dark button that opens the enquiry form with the
// service prefilled, and that service's WhatsApp link. On desktop a doodle sits left of each row.
//   detail = false (Home):      compact rows, button says "Get a Quote"
//   detail = true  (/services): adds the trademark explainers and sector desks, "Get Started"
export default function ServiceList({ detail = false, defaultOpen = 0 }) {
  const { hash } = useLocation();
  const [open, setOpen] = useState(defaultOpen);
  const openEnquiry = useOpenEnquiry();
  const base = useId();

  // /services#gst opens that row.
  useEffect(() => {
    const index = SERVICES.findIndex((s) => `#${s.id}` === hash);
    if (index > -1) setOpen(index);
  }, [hash]);

  return (
    <ol className="lx-slist">
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <Reveal as="li" group key={s.id} id={s.id} className={`lx-srow lx-redraw ${isOpen ? "is-open" : ""}`}>
            <span className="lx-srow-thumb lx-fade" aria-hidden="true">
              <Doodle name={s.icon} size={56} />
            </span>
            <div className="lx-srow-main lx-fade" style={{ "--d": "60ms" }}>
              <h3 className="lx-srow-head">
                <button id={btnId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="lx-srow-n">{pad2(i + 1)}.</span>
                  <span className="lx-srow-title">
                    {s.title}
                    {s.highlighted && <span className="lx-tag">Most requested</span>}
                  </span>
                  <span className="lx-srow-line">{s.line}</span>
                  <span className="lx-plus" aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={btnId} className="lx-srow-panel" {...(isOpen ? {} : { inert: "" })}>
                <div className="lx-srow-inner">
                  <div className="lx-srow-body">
                    <p className="lx-srow-desc">{s.description}</p>
                    <ul className="lx-chips" aria-label={`${s.title}: what we handle`}>
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    {detail && s.markTypes && (
                      <div className="lx-explain">
                        <h4 className="lx-label">Types of trademark</h4>
                        <dl className="lx-explain-grid">
                          {s.markTypes.map((m) => (
                            <div key={m.name}>
                              <dt><span className="lx-chip">{m.name}</span></dt>
                              <dd>{m.text}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                    {detail && s.symbols && (
                      <div className="lx-explain">
                        <h4 className="lx-label">™ and ®: the difference</h4>
                        <dl className="lx-explain-grid lx-explain-symbols">
                          {s.symbols.map((m) => (
                            <div key={m.symbol}>
                              <dt aria-label={m.symbol === "™" ? "Trademark symbol" : "Registered symbol"}>{m.symbol}</dt>
                              <dd>{m.text}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                    {detail && s.desks && (
                      <div className="lx-explain">
                        <h4 className="lx-label">Sector desks</h4>
                        <ul className="lx-chips">
                          {s.desks.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="lx-srow-actions">
                      <button type="button" className="lx-btn lx-btn-sm" onClick={() => openEnquiry({ need: s.title })}>
                        {detail ? "Get Started" : "Get a Quote"} <Arrow />
                      </button>
                      <a className="lx-link" href={serviceWhatsappHref(s)} target="_blank" rel="noopener noreferrer" aria-label={`Ask on WhatsApp about ${s.title}`}>
                        <WhatsAppIcon size={18} /> Ask on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
