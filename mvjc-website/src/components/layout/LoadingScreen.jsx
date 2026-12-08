import { useEffect, useRef, useState } from "react";
import { LOADING } from "@/config/site.js";
import { markReady } from "@/lib/app-state.js";
import Logo from "@/components/ui/Logo.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";

// Loading screen: a certificate rises in, a counter runs to 100%, the "BUSINESS REGISTERED"
// stamp drops onto it, the logo fades in and the whole screen lifts away. About 2.5s in total.
//
// index.html decides before first paint whether it runs: once per browser session
// (sessionStorage) and never with reduced motion. It then adds html.is-loading, which shows a
// plain burgundy cover until this component mounts. The real page renders underneath from the
// start, so the largest content is painted early; html.is-ready starts the page-load choreography.
const T = { count: [150, 1250], stamp: 1250, logo: 1520, lift: 2000, done: LOADING.totalMs };

function finish() {
  const html = document.documentElement;
  html.classList.remove("is-loading", "is-splash");
  html.classList.add("is-ready");
  markReady();
}

export default function LoadingScreen() {
  const [show] = useState(() => document.documentElement.classList.contains("is-loading"));
  const [phase, setPhase] = useState("in"); // in -> stamped -> lift -> gone
  const countRef = useRef(null);

  useEffect(() => {
    if (!show) {
      finish();
      return;
    }
    document.documentElement.classList.add("is-splash");
    try {
      sessionStorage.setItem(LOADING.storageKey, "1");
    } catch {
      /* private mode: the screen simply shows again next time */
    }

    // Counter: 0 to 100 with an ease-out, written straight to the DOM.
    let raf = 0;
    const t0 = performance.now();
    const [from, to] = T.count;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0 - from) / (to - from)));
      if (countRef.current) countRef.current.textContent = `${Math.round((1 - Math.pow(1 - p, 3)) * 100)}%`;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timers = [
      setTimeout(() => setPhase("stamped"), T.stamp),
      setTimeout(() => {
        setPhase("lift");
        finish();
      }, T.lift),
      setTimeout(() => setPhase("gone"), T.done),
    ];
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [show]);

  if (!show || phase === "gone") return null;
  const stamped = phase !== "in";

  return (
    <div className={`lx-loading ${phase === "lift" ? "is-lifting" : ""}`}>
      <p className="sr-only" role="status">Loading</p>
      <div className="lx-loading-inner" aria-hidden="true">
        <div className="lx-cert-mask">
          <div className={`lx-cert ${stamped ? "is-stamped" : ""}`}>
            <p className="lx-cert-title">Certificate of Registration</p>
            <span className="lx-cert-rule" />
            <span className="lx-cert-line" style={{ width: "82%" }} />
            <span className="lx-cert-line" style={{ width: "64%" }} />
            <span className="lx-cert-line" style={{ width: "73%" }} />
            <div className="lx-cert-foot">
              <svg className="lx-cert-sign" viewBox="0 0 120 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength="1" d="M4 26c8-14 14-20 17-17 3 3-8 17-5 19 4 2 9-13 13-12 3 1-2 9 1 10 4 1 6-8 10-8 3 0 0 7 4 7 5 0 7-9 12-9 3 0 1 7 5 7 6 0 12-3 22-5" />
                <path pathLength="1" d="M8 32h104" strokeWidth="1" />
              </svg>
              <RegisteredStamp text="BUSINESS REGISTERED ✓" size={118} landed={stamped} className="lx-cert-stamp" />
            </div>
          </div>
        </div>
        <p className="lx-loading-count">
          <span ref={countRef} className="lx-num">0%</span>
          <span className="lx-loading-label">Preparing your registration…</span>
        </p>
        <Logo variant="horizontal-gold" className={`lx-loading-logo ${stamped ? "is-in" : ""}`} decorative />
      </div>
    </div>
  );
}
