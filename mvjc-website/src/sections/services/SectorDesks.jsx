import { useEffect, useId, useRef, useState } from "react";
import useMediaQuery from "@/hooks/useMediaQuery.js";
import { prefersReducedMotion } from "@/lib/motion.js";
import { pad2 } from "@/lib/format.js";

const HOVER_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 960px)";
const src = (key) => `/images/sectors/${key}.webp`;

function Tags({ tags }) {
  return (
    <ul className="lx-sector-tags" aria-label="Typical licences">
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

// Desktop: editorial numbered rows; hovering a row reveals that sector's photo near the cursor.
function HoverList({ items }) {
  const wrapRef = useRef(null);
  const previewRef = useRef(null);
  const [active, setActive] = useState(-1);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = prefersReducedMotion();
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const paint = () => {
    const p = pos.current;
    const t = target.current;
    const k = reduce.current ? 1 : 0.16;
    p.x += (t.x - p.x) * k;
    p.y += (t.y - p.y) * k;
    if (previewRef.current) previewRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    frame.current = Math.abs(t.x - p.x) + Math.abs(t.y - p.y) > 0.5 ? requestAnimationFrame(paint) : 0;
  };

  // The photo follows the cursor horizontally but sits just above the hovered row
  // (below it for the first row), so it never covers the text being read.
  const FRAME_W = 280;
  const FRAME_H = 210;
  const GAP = 14;
  const onMove = (e, jump = false) => {
    const r = wrapRef.current.getBoundingClientRect();
    const row = e.target.closest?.(".lx-sector-row");
    const x = Math.min(Math.max(e.clientX - r.left, FRAME_W / 2), r.width - FRAME_W / 2);
    let y = target.current.y;
    if (row) {
      const rr = row.getBoundingClientRect();
      const above = rr.top - r.top - GAP - FRAME_H;
      y = above >= 0 ? above : rr.bottom - r.top + GAP;
    }
    target.current = { x: x - FRAME_W / 2, y };
    if (jump) pos.current = { ...target.current }; // entering the list: start at the cursor, no glide in
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  return (
    <div
      className="lx-sectors"
      ref={wrapRef}
      onMouseEnter={(e) => onMove(e, true)}
      onMouseMove={onMove}
      onMouseLeave={() => setActive(-1)}
    >
      <ol className={`lx-sector-list ${active > -1 ? "has-active" : ""}`}>
        {items.map((s, i) => (
          <li key={s.name} className={`lx-sector-row ${active === i ? "is-active" : ""}`} onMouseEnter={() => setActive(i)}>
            <span className="lx-sector-n">{pad2(i + 1)}</span>
            <h3 className="lx-sector-name">{s.name}</h3>
            <div className="lx-sector-info">
              <p>{s.detail}</p>
              <Tags tags={s.tags} />
            </div>
            <span className="lx-sector-arrow" aria-hidden="true">↗</span>
          </li>
        ))}
      </ol>

      <div className={`lx-sector-preview ${active > -1 ? "is-on" : ""}`} ref={previewRef} aria-hidden="true">
        <div className="lx-sector-preview-frame">
          {items.map((s, i) => (
            <img
              key={s.img}
              src={src(s.img)}
              alt=""
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
              className={active === i ? "is-active" : ""}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Touch / small screens: accordion. Tapping a row expands it to show the photo and details.
function AccordionList({ items }) {
  const [open, setOpen] = useState(-1);
  const base = useId();

  return (
    <ol className="lx-sector-list is-accordion">
      {items.map((s, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <li key={s.name} className={`lx-sector-row ${isOpen ? "is-open" : ""}`}>
            <h3 className="lx-sector-head">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="lx-sector-n">{pad2(i + 1)}</span>
                <span className="lx-sector-name">{s.name}</span>
                <span className="lx-sector-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="lx-sector-panel" {...(isOpen ? {} : { inert: "" })}>
              <div className="lx-sector-panel-inner">
                <img src={src(s.img)} alt={s.alt || s.name} width="800" height="600" loading="lazy" decoding="async" />
                <p>{s.detail}</p>
                <Tags tags={s.tags} />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function SectorDesks({ items }) {
  const hover = useMediaQuery(HOVER_QUERY);
  return hover ? <HoverList items={items} /> : <AccordionList items={items} />;
}
