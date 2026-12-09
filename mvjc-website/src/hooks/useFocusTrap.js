import { useEffect, useRef } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const visible = (el) => !el.closest("[hidden], [inert], .lx-trap");

// While `active`: moves focus into `containerRef`, keeps Tab / Shift+Tab cycling through
// `extraRefs` + the container's focusable elements, and calls onEscape on Esc.
export default function useFocusTrap(active, containerRef, { extraRefs = [], onEscape } = {}) {
  // Keep the latest options without re-running the effect on every render.
  const options = useRef({ extraRefs, onEscape });
  options.current = { extraRefs, onEscape };

  useEffect(() => {
    if (!active) return;
    const first = [...(containerRef.current?.querySelectorAll(FOCUSABLE) ?? [])].find(visible);
    const t = setTimeout(() => first?.focus({ preventScroll: true }), 60);

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        options.current.onEscape?.();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [
        ...options.current.extraRefs.map((r) => r.current),
        ...(containerRef.current?.querySelectorAll(FOCUSABLE) ?? []),
      ].filter((el) => el && visible(el));
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (!items.includes(document.activeElement)) {
        e.preventDefault();
        firstEl.focus();
      } else if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [active, containerRef]);
}
