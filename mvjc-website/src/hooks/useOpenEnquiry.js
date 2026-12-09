import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { setPrefill } from "@/lib/app-state.js";

// Returns openEnquiry({ need, details, source }): prefills the enquiry form and takes the visitor
// to it. If this page shows an enquiry form it scrolls there; otherwise it opens the Contact page
// at its form.
export default function useOpenEnquiry() {
  const navigate = useNavigate();
  return useCallback(
    (prefill = {}) => {
      setPrefill({ source: "enquiry-form", ...prefill });
      const form = [...document.querySelectorAll("[data-enquiry]")].find((el) => el.offsetParent !== null);
      if (form) {
        form.scrollIntoView({ behavior: "smooth", block: "start" });
        form.querySelector("input")?.focus({ preventScroll: true });
      } else {
        navigate("/contact#enquiry");
      }
    },
    [navigate]
  );
}
