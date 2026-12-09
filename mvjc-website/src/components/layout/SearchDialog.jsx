import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SUGGESTIONS, search } from "@/lib/search-index.js";
import useFocusTrap from "@/hooks/useFocusTrap.js";
import useScrollLock from "@/hooks/useScrollLock.js";
import Icon from "@/components/ui/Icon.jsx";

// Site search: services, categories, journeys, client types, articles and pages, searched in the
// browser (nothing is sent anywhere).
export default function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState("");
  const box = useRef(null);
  const input = useRef(null);
  const id = useId().replace(/:/g, "");
  useScrollLock(open, "lx-dialog-open");
  useFocusTrap(open, box, { onEscape: onClose });

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const t = setTimeout(() => input.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  if (!open) return null;
  const results = search(query);

  return (
    <div className="lx-overlay" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} className="lx-dialog lx-search" role="dialog" aria-modal="true" aria-labelledby={`${id}-label`}>
        <div className="lx-search-bar">
          <Icon name="search" size={20} />
          <label id={`${id}-label`} htmlFor={`${id}-q`} className="sr-only">Search services and pages</label>
          <input
            ref={input}
            id={`${id}-q`}
            type="search"
            placeholder="Search services, e.g. trademark"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            aria-controls={`${id}-results`}
          />
          <button type="button" className="lx-icon-btn" onClick={onClose} aria-label="Close search">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div id={`${id}-results`} className="lx-search-results">
          {!query.trim() ? (
            <div className="lx-search-suggest">
              <p className="lx-search-label">Popular searches</p>
              <div className="lx-chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="lx-chip" onClick={() => setQuery(s)}>{s}</button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <>
              <p className="sr-only" role="status">{results.length} results</p>
              <ul>
                {results.map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} onClick={onClose}>
                      <span className="lx-search-title">{r.title}</span>
                      <span className="lx-search-kind">{r.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="lx-search-empty" role="status">
              Nothing found for “{query}”. Try another word, or <Link to="/contact" onClick={onClose}>ask our team</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
