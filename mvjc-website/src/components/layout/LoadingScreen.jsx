import { useEffect, useState } from "react";
import { LOADING, SITE } from "@/config/site.js";
import { markReady } from "@/lib/app-state.js";
import Logo from "@/components/ui/Logo.jsx";
import RegisteredStamp from "@/components/ui/RegisteredStamp.jsx";

// Loading screen: the MVJC mark and name come in (0.8s), an "AUTHORISED" stamp in the logo's gold
// drops beside them and holds (1s), then the whole screen lifts away. About 2.3s in total.
// The supplied stacked logo still carries the old name, so the icon is used with the new name
// set in text until the client sends an updated logo.
//
// index.html decides before first paint whether it runs: on every full page load, but never
// with reduced motion. It then adds html.is-loading, which shows a plain charcoal cover until
// this component mounts. The real page renders underneath from the start, so the largest content
// is painted early; html.is-ready starts the page-load choreography.
const T = { stamp: 800, lift: 1800, done: LOADING.totalMs };

function finish() {
  const html = document.documentElement;
  html.classList.remove("is-loading", "is-splash");
  html.classList.add("is-ready");
  markReady();
}

export default function LoadingScreen() {
  const [show] = useState(() => document.documentElement.classList.contains("is-loading"));
  const [phase, setPhase] = useState("in"); // in (logo) -> stamped -> lift -> gone

  useEffect(() => {
    if (!show) {
      finish();
      return;
    }
    document.documentElement.classList.add("is-splash");
    const timers = [
      setTimeout(() => setPhase("stamped"), T.stamp),
      setTimeout(() => {
        setPhase("lift");
        finish();
      }, T.lift),
      setTimeout(() => setPhase("gone"), T.done),
    ];
    return () => timers.forEach(clearTimeout);
  }, [show]);

  if (!show || phase === "gone") return null;
  return (
    <div className={`lx-loading ${phase === "lift" ? "is-lifting" : ""}`}>
      <p className="sr-only" role="status">Loading</p>
      <div className="lx-loading-inner" aria-hidden="true">
        <div className="lx-loading-logo">
          <Logo variant="icon-gold" decorative className="lx-loading-icon" />
          <span className="lx-loading-name">{SITE.shortName}</span>
          <span className="lx-loading-sub">Legal &amp; Business Consultancy</span>
          <span className="lx-loading-meaning">{SITE.meaning}</span>
        </div>
        <RegisteredStamp text="AUTHORISED ✓" size={124} tone="gold" landed={phase !== "in"} className="lx-loading-stamp" />
      </div>
    </div>
  );
}
