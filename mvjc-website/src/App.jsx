import { Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/layout/ScrollToTop.jsx";
import Header from "@/components/layout/Header.jsx";
import Footer from "@/components/layout/Footer.jsx";
import QuickActions from "@/components/layout/QuickActions.jsx";
import Home from "@/pages/Home.jsx";
import Services from "@/pages/Services.jsx";
import Contact from "@/pages/Contact.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <QuickActions />
    </>
  );
}
