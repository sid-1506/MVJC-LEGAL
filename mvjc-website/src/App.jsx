import { lazy, Suspense, useEffect } from "react";
import { Route } from "react-router-dom";
import { JOURNEYS, journeyPath } from "@/data/journeys.js";
import { LEGAL_PAGES, legalPath } from "@/data/legal.js";
import useSeo from "@/hooks/useSeo.js";
import Header from "@/components/layout/Header.jsx";
import Footer from "@/components/layout/Footer.jsx";
import QuickActions from "@/components/layout/QuickActions.jsx";
import LoadingScreen from "@/components/layout/LoadingScreen.jsx";
import RouteTransition from "@/components/layout/RouteTransition.jsx";
import DisclaimerModal from "@/components/layout/DisclaimerModal.jsx";
import CookieBanner from "@/components/layout/CookieBanner.jsx";

// Each page is its own chunk, loaded when it is first opened. The addresses match
// shared/routes.js, which also gives every page its title, description and breadcrumb.
const pages = {
  home: () => import("@/pages/Home.jsx"),
  about: () => import("@/pages/About.jsx"),
  services: () => import("@/pages/Services.jsx"),
  category: () => import("@/pages/Category.jsx"),
  service: () => import("@/pages/Service.jsx"),
  journey: () => import("@/pages/Journey.jsx"),
  who: () => import("@/pages/WhoWeServe.jsx"),
  resources: () => import("@/pages/Resources.jsx"),
  article: () => import("@/pages/Article.jsx"),
  contact: () => import("@/pages/Contact.jsx"),
  consultation: () => import("@/pages/Consultation.jsx"),
  legal: () => import("@/pages/Legal.jsx"),
  thanks: () => import("@/pages/ThankYou.jsx"),
  notFound: () => import("@/pages/NotFound.jsx"),
};
const P = Object.fromEntries(Object.entries(pages).map(([k, load]) => [k, lazy(load)]));
// The agent popup first appears after 15 seconds, so it never needs to be in the first download.
const AgentPopup = lazy(() => import("@/components/layout/AgentPopup.jsx"));

export default function App() {
  useSeo();

  // Pause time-based motion while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => document.documentElement.classList.toggle("is-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Once the first page has settled and the browser is idle, fetch the main pages' chunks so
  // moving between pages is instant.
  useEffect(() => {
    const warm = () => ["home", "services", "category", "service", "contact", "about"].forEach((k) => pages[k]().catch(() => {}));
    let idle = 0;
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(warm, { timeout: 4000 });
      else warm();
    }, 5000);
    return () => {
      clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, []);

  return (
    <>
      <a className="lx-skip" href="#main">Skip to content</a>
      <LoadingScreen />
      <Header />
      <div className="lx-page">
        <RouteTransition>
          <Route path="/" element={<P.home />} />
          <Route path="/about" element={<P.about />} />
          <Route path="/services" element={<P.services />} />
          <Route path="/services/:category" element={<P.category />} />
          <Route path="/services/:category/:service" element={<P.service />} />
          {JOURNEYS.map((j) => (
            <Route key={j.id} path={journeyPath(j.id)} element={<P.journey id={j.id} />} />
          ))}
          <Route path="/who-we-serve" element={<P.who />} />
          <Route path="/resources" element={<P.resources />} />
          <Route path="/resources/:slug" element={<P.article />} />
          <Route path="/contact" element={<P.contact />} />
          <Route path="/consultation" element={<P.consultation />} />
          {LEGAL_PAGES.map((l) => (
            <Route key={l.id} path={legalPath(l.id)} element={<P.legal id={l.id} />} />
          ))}
          <Route path="/thank-you" element={<P.thanks />} />
          <Route path="*" element={<P.notFound />} />
        </RouteTransition>
        <Footer />
      </div>
      <QuickActions />
      <DisclaimerModal />
      <CookieBanner />
      <Suspense fallback={null}>
        <AgentPopup />
      </Suspense>
    </>
  );
}
