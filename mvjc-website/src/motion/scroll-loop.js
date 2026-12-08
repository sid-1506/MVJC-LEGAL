// The one requestAnimationFrame loop shared by every scroll-linked effect on the site.
// Subscribers get three phases, so layout is read once and never thrashed:
//   measure(state)  read the DOM (sizes, positions). Runs after a resize or a layout change.
//   prepare(state)  write anything that depends on those measurements.
//   update(state)   runs on every scroll frame; write transform / opacity / dashoffset only.
// The loop only runs when the page has scrolled or resized, uses passive listeners, reads the
// native scroll position (scrolling is never hijacked) and stops while the tab is hidden.
const subscribers = new Set();
const state = { y: 0, vh: 0, vw: 0, docH: 0, max: 1, progress: 0 };
let frame = 0;
let dirty = true;
let started = false;
let observer = null;

function tick() {
  frame = 0;
  if (document.hidden) return;
  if (dirty) {
    dirty = false;
    const root = document.documentElement;
    state.vh = window.innerHeight;
    state.vw = root.clientWidth;
    state.docH = root.scrollHeight;
    state.max = Math.max(1, state.docH - state.vh);
    state.y = window.scrollY;
    subscribers.forEach((s) => s.measure?.(state));
    subscribers.forEach((s) => s.prepare?.(state));
  }
  state.y = window.scrollY;
  state.progress = Math.min(1, Math.max(0, state.y / state.max));
  subscribers.forEach((s) => s.update?.(state));
}

function request() {
  if (!frame) frame = requestAnimationFrame(tick);
}

// Ask every subscriber to measure again on the next frame (layout changed).
export function invalidate() {
  dirty = true;
  request();
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", invalidate, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) request();
  });
  // The page height changes when accordions open, fonts load or images arrive.
  if ("ResizeObserver" in window) {
    observer = new ResizeObserver(invalidate);
    observer.observe(document.body);
  }
  document.fonts?.ready.then(invalidate);
}

// subscribe({ measure, prepare, update }) returns an unsubscribe function.
export function subscribe(subscriber) {
  start();
  subscribers.add(subscriber);
  invalidate();
  return () => subscribers.delete(subscriber);
}

export const clamp01 = (n) => Math.min(1, Math.max(0, n));
