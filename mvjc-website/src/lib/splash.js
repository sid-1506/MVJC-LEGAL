// Loading screen (markup and CSS live in index.html).
// Once the logo image is ready it fades in, stays for about a second, then the screen fades
// out and the page opens. Runs once per full page load, not on in-app navigation.
const HOLD_MS = 1000; // how long the logo stays fully visible
const FADE_OUT_MS = 500; // matches the #splash transition in index.html
const MAX_WAIT_MS = 2500; // never wait longer than this for the logo file

export function runSplash() {
  const splash = document.getElementById("splash");
  const html = document.documentElement;
  if (!splash) {
    html.classList.remove("is-loading");
    return;
  }
  const img = splash.querySelector("img");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const logoReady = new Promise((resolve) => {
    if (!img || (img.complete && img.naturalWidth)) return resolve();
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
    setTimeout(resolve, MAX_WAIT_MS);
  });

  logoReady.then(() => {
    // Next frame, so the fade-in transition actually runs.
    requestAnimationFrame(() => splash.classList.add("is-in"));
    setTimeout(() => {
      splash.classList.add("is-out");
      html.classList.remove("is-loading");
      setTimeout(() => splash.remove(), reduce ? 250 : FADE_OUT_MS + 50);
    }, (reduce ? 300 : 600) + HOLD_MS); // fade-in time + hold
  });
}
