import { ANALYTICS } from "@/config/site.js";

// Conversion tracking (brief, section 7): form submissions, call clicks and WhatsApp clicks.
// Sends an event to Google Analytics 4 only once analytics has been loaded, which happens only
// after the visitor accepts cookies (components/layout/CookieBanner.jsx). Otherwise it does nothing.
export function track(event, params = {}) {
  if (!ANALYTICS.ga4Id || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

// Loads gtag.js for the configured GA4 property. Called after consent.
let loaded = false;
export function loadAnalytics() {
  if (loaded || !ANALYTICS.ga4Id) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  };
  window.gtag("js", new Date());
  window.gtag("config", ANALYTICS.ga4Id, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS.ga4Id)}`;
  document.head.appendChild(s);
}

// Call and WhatsApp clicks anywhere on the page.
export function trackContactClicks() {
  const onClick = (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href.startsWith("tel:")) track("call_click", { page: location.pathname });
    else if (href.includes("wa.me/")) track("whatsapp_click", { page: location.pathname });
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
