import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DISCLAIMER_POPUP } from "@/config/site.js";
import { markCleared, useAppState } from "@/lib/app-state.js";
import { readStore, writeStore } from "@/lib/storage.js";
import useFocusTrap from "@/hooks/useFocusTrap.js";
import useScrollLock from "@/hooks/useScrollLock.js";
import BrandMark from "@/components/ui/BrandMark.jsx";

// First-visit disclaimer (brief, section 9): shown once the loading screen has lifted, until the
// visitor clicks "I Agree" (remembered in this browser). "Leave" takes them back where they came from.
const agreedBefore = () => readStore(DISCLAIMER_POPUP.storageKey) === "1";

export default function DisclaimerModal() {
  const { ready } = useAppState();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useScrollLock(open, "lx-dialog-open");
  useFocusTrap(open, box);

  useEffect(() => {
    if (!ready) return;
    if (agreedBefore()) markCleared();
    else setOpen(true);
  }, [ready]);

  const agree = () => {
    writeStore(DISCLAIMER_POPUP.storageKey, "1");
    setOpen(false);
    markCleared();
  };
  const leave = () => {
    if (document.referrer && window.history.length > 1) window.history.back();
    else window.location.replace("about:blank");
  };

  if (!open) return null;
  return (
    <div className="lx-overlay is-solid">
      <div ref={box} className="lx-dialog lx-disclaimer" role="alertdialog" aria-modal="true" aria-labelledby="disclaimer-title" aria-describedby="disclaimer-text">
        <BrandMark decorative />
        <h2 id="disclaimer-title" className="lx-disclaimer-title">{DISCLAIMER_POPUP.title}</h2>
        <p id="disclaimer-text">{DISCLAIMER_POPUP.text}</p>
        <div className="lx-disclaimer-actions">
          <button type="button" className="lx-btn lx-btn-ink" onClick={agree}>{DISCLAIMER_POPUP.agree}</button>
          <button type="button" className="lx-btn lx-btn-outline" onClick={leave}>{DISCLAIMER_POPUP.leave}</button>
        </div>
        <p className="lx-disclaimer-more">
          Read the full <Link to="/disclaimer" onClick={agree}>disclaimer</Link> and <Link to="/privacy-policy" onClick={agree}>privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}
