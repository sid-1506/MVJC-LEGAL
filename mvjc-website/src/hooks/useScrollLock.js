import { useEffect } from "react";

// Locks page scrolling while `locked` (adds html.lx-menu-open, which sets overflow: hidden)
// and pads the body by the scrollbar width so the layout does not jump.
export default function useScrollLock(locked, className = "lx-menu-open") {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    html.classList.add(className);
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : "";
    return () => {
      html.classList.remove(className);
      document.body.style.paddingRight = "";
    };
  }, [locked, className]);
}
