import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ANALYTICS } from "@/config/site.js";
import { useAppState } from "@/lib/app-state.js";
import { readStore, writeStore } from "@/lib/storage.js";
import { loadAnalytics, trackContactClicks } from "@/lib/track.js";

// Cookie consent (brief, section 9). Analytics (brief, section 7) is the only thing on the site
// that sets cookies, so while no Google Analytics ID is configured nothing is shown at all.
// Analytics loads only after "Accept".
export default function CookieBanner() {
  const { cleared } = useAppState();
  const [choice, setChoice] = useState(() => readStore(ANALYTICS.storageKey));

  useEffect(() => {
    if (choice !== "accepted" || !ANALYTICS.ga4Id) return;
    loadAnalytics();
    return trackContactClicks();
  }, [choice]);

  if (!ANALYTICS.ga4Id || choice || !cleared) return null;
  const decide = (value) => {
    writeStore(ANALYTICS.storageKey, value);
    setChoice(value);
  };

  return (
    <div className="lx-cookie" role="region" aria-label="Cookie choice">
      <p>
        We use cookies to understand how visitors use this site, only if you allow it. See our <Link to="/privacy-policy">privacy policy</Link>.
      </p>
      <div className="lx-cookie-actions">
        <button type="button" className="lx-btn lx-btn-ink lx-btn-sm" onClick={() => decide("accepted")}>Accept</button>
        <button type="button" className="lx-btn lx-btn-outline lx-btn-sm" onClick={() => decide("declined")}>Decline</button>
      </div>
    </div>
  );
}
