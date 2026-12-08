import { Suspense, useEffect, useState } from "react";
import { Routes, useLocation } from "react-router-dom";

// Route changes: the current page fades out quickly, the page swaps, the window returns to the
// top and the new page fades in (about 240ms in all). Links to a #hash scroll to that element
// instead, once it exists. Scrolling itself is always the browser's own.
function scrollToHash(hash, tries = 0) {
  const el = document.getElementById(hash.slice(1));
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (tries < 40) setTimeout(() => scrollToHash(hash, tries + 1), 50); // the page may still be loading
}

export default function RouteTransition({ children }) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const leaving = location.pathname !== shown.pathname;

  // Same page, new hash: just scroll.
  useEffect(() => {
    if (!leaving && location.hash) scrollToHash(location.hash);
  }, [leaving, location.hash, location.key]);

  const swap = () => {
    if (!leaving) return;
    setShown(location);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (location.hash) scrollToHash(location.hash);
  };

  // If the fade-out never reports back (reduced motion, hidden tab), swap anyway.
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(swap, 180);
    return () => clearTimeout(t);
  });

  return (
    <main
      id="main"
      tabIndex={-1}
      key={shown.pathname}
      className={`lx-route ${leaving ? "is-leaving" : ""}`}
      onAnimationEnd={(e) => e.target === e.currentTarget && swap()}
    >
      <Suspense fallback={<div className="lx-route-wait" />}>
        <Routes location={shown}>{children}</Routes>
      </Suspense>
    </main>
  );
}
