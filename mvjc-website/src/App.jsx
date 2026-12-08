import { lazy, Suspense, useEffect } from "react";
import { Route } from "react-router-dom";
import Header from "@/components/layout/Header.jsx";
import Footer from "@/components/layout/Footer.jsx";
import QuickActions from "@/components/layout/QuickActions.jsx";
import LoadingScreen from "@/components/layout/LoadingScreen.jsx";
import RouteTransition from "@/components/layout/RouteTransition.jsx";
import ScrollDoodle from "@/components/layout/ScrollDoodle.jsx";

// Each page is its own chunk, loaded when it is first opened.
const pages = {
  home: () => import("@/pages/Home.jsx"),
  about: () => import("@/pages/About.jsx"),
  services: () => import("@/pages/Services.jsx"),
  contact: () => import("@/pages/Contact.jsx"),
};
const Home = lazy(pages.home);
const About = lazy(pages.about);
const Services = lazy(pages.services);
const Contact = lazy(pages.contact);
// The agent popup first appears after 15 seconds, so it never needs to be in the first download.
const AgentPopup = lazy(() => import("@/components/layout/AgentPopup.jsx"));

export default function App() {
  // Pause time-based motion (marquee, pulse ring) while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => document.documentElement.classList.toggle("is-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Once the first page has settled and the browser is idle, fetch the other pages' chunks so
  // moving between pages is instant.
  useEffect(() => {
    const warm = () => Object.values(pages).forEach((load) => load().catch(() => {}));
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
        <ScrollDoodle />
        <RouteTransition>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </RouteTransition>
        <Footer />
      </div>
      <QuickActions />
      <Suspense fallback={null}>
        <AgentPopup />
      </Suspense>
    </>
  );
}
