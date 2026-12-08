import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { invalidate, subscribe, prefersReducedMotion } from "@/motion";
import Doodle from "@/components/ui/Doodle.jsx";

// The global scroll doodle: one hand-drawn line that travels the whole page, from below the
// header to the stamp in the footer. It draws as the page scrolls down and un-draws on the way
// up, with a small fountain pen riding at its tip.
//
// The route is built from markers in the page, so sections stay in charge of where it goes:
//   [data-hero]                      the line starts below the header, in the right margin
//   [data-doodle-cross="left|right"] change margin inside this section's top padding
//   [data-doodle-cross="rail"]       leave the margin for the first [data-doodle-via] inside
//   [data-doodle-via]                pass through the centre of this element (Process steps)
//   [data-doodle-step]               gets data-reached when the line arrives at its via point
//   [data-doodle-stamp]              its stamp lands when the line arrives
//   [data-doodle-end]                the line ends just above this element (footer stamp)
//   [data-doodle-checkpoint="name"]  a small doodle draws in beside this section
//   [data-dark]                      the line switches from matte gold to logo gold here
//
// It sits at z-index 1: above section backgrounds, below all content (z-index 2), in the page
// margins on desktop and at the screen edge on mobile, so it never covers text or buttons.
// Only stroke-dashoffset and transform change while scrolling, inside the shared rAF loop.
// The line is cut into short pieces so each frame repaints one small strip, and the SVG has
// its own compositor layer so that strip never forces the page content to repaint.

const CHECKPOINTS = ["document", "search", "shield", "certificate", "handshake"];
const PIECE = 640; // px of line per <path>
const NS = "http://www.w3.org/2000/svg";

const smooth = (t) => t * t * (3 - 2 * t);
const num = (v) => parseFloat(v) || 0;

export default function ScrollDoodle() {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const penRef = useRef(null);
  const { pathname } = useLocation();

  // A new page means a new route for the line: measure again once it has rendered.
  useEffect(() => {
    invalidate();
    const t = setTimeout(invalidate, 450);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    const pen = penRef.current;
    const page = root.parentElement;
    const html = document.documentElement;
    const group = svg.querySelector("g");
    const gradient = svg.querySelector("linearGradient");
    const marks = [...root.querySelectorAll(".lx-sd-mark")];
    const reduce = prefersReducedMotion();
    html.classList.add("has-doodle");

    let plan = null; // measured from the DOM
    let geo = null; // the line built from the plan
    let active = -1; // index of the piece being drawn

    function measure(s) {
      const pr = page.getBoundingClientRect();
      const pageTop = pr.top + s.y;
      const W = pr.width;
      const H = pr.height;
      const css = getComputedStyle(html);
      const pad = num(css.getPropertyValue("--pad")) || 20;
      const headerH = num(css.getPropertyValue("--header-h")) || 64;
      const gutter = (W - Math.min(W - 2 * pad, num(css.getPropertyValue("--max")) || 1180)) / 2;
      const mobile = W < 768;
      const xLeft = mobile ? 10 : gutter / 2;
      const xRight = W - xLeft;
      const box = (el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + s.y - pageTop, left: r.left - pr.left, width: r.width, height: r.height };
      };

      const hero = page.querySelector("[data-hero]");
      const startY = (hero ? box(hero).top : 0) + headerH + 28;
      const keys = [{ y: startY, x: xRight }];
      const vias = [];
      let x = xRight;
      let endY = H - 40;
      let endEl = null;

      page.querySelectorAll("[data-doodle-cross], [data-doodle-via], [data-doodle-end]").forEach((el) => {
        const b = box(el);
        if (b.height === 0 && b.width === 0) return; // hidden at this width
        if (el.hasAttribute("data-doodle-cross")) {
          const to = el.dataset.doodleCross;
          let target = to === "left" ? xLeft : xRight;
          if (to === "rail") {
            const via = el.querySelector("[data-doodle-via]");
            if (!via) return;
            const vb = box(via);
            target = vb.left + vb.width / 2;
          }
          const padTop = num(getComputedStyle(el).paddingTop);
          keys.push({ y: b.top + Math.min(14, padTop * 0.2), x }, { y: b.top + Math.max(40, padTop - 14), x: target });
          x = target;
        } else if (el.hasAttribute("data-doodle-via")) {
          const cy = b.top + b.height / 2;
          x = b.left + b.width / 2;
          keys.push({ y: cy, x });
          vias.push({ el, y: cy, step: el.closest("[data-doodle-step]"), stamp: el.closest("[data-doodle-stamp]") });
        } else {
          endEl = el;
          endY = b.top - 6;
          keys.push({ y: endY - 96, x }, { y: endY, x: b.left + b.width / 2 });
        }
      });
      if (!endEl) keys.push({ y: endY, x });

      // Keyframes must run strictly down the page.
      keys.sort((a, b) => a.y - b.y);
      for (let i = 1; i < keys.length; i++) if (keys[i].y <= keys[i - 1].y) keys[i].y = keys[i - 1].y + 1;

      const dark = [...page.querySelectorAll("[data-dark]")].map((el) => {
        const b = box(el);
        return [b.top, b.top + b.height];
      });

      const checkpoints = marks.map((mark) => {
        const anchor = page.querySelector(`[data-doodle-checkpoint="${mark.dataset.name}"]`);
        if (!anchor || (mobile && !anchor.hasAttribute("data-doodle-mobile"))) return null;
        const b = box(anchor);
        const padTop = num(getComputedStyle(anchor).paddingTop);
        const offset = num(anchor.dataset.doodleOffset) || (mobile ? Math.max(28, padTop * 0.5) : Math.max(96, padTop * 0.9));
        return { mark, y: b.top + Math.min(offset, b.height - 30) };
      });

      plan = {
        W, H, mobile, keys, vias, dark, checkpoints, endEl,
        amp: mobile ? 2.5 : Math.max(2, Math.min(8, gutter / 2 - 14)),
        size: mobile ? 20 : Math.max(22, Math.min(36, gutter - 12)),
      };
    }

    // x on the route at height y: smooth steps between keyframes, plus a slight hand wobble
    // that fades out near via points so the line passes exactly through them.
    function xAt(y, wobble = true) {
      const { keys, vias, amp } = plan;
      let k = 0;
      while (k < keys.length - 2 && keys[k + 1].y < y) k++;
      const a = keys[k];
      const b = keys[k + 1] || a;
      const t = b.y > a.y ? Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y))) : 0;
      let x = a.x + (b.x - a.x) * smooth(t);
      if (wobble) {
        let near = Infinity;
        for (const v of vias) near = Math.min(near, Math.abs(v.y - y));
        near = Math.min(near, Math.abs(keys[0].y - y), Math.abs(keys[keys.length - 1].y - y));
        const w = 0.62 * Math.sin(y * 0.0105 + 0.7) + 0.38 * Math.sin(y * 0.0238 + 2.1);
        x += amp * w * Math.min(1, near / 70);
      }
      return x;
    }

    function prepare() {
      if (!plan) return;
      const { W, H, keys, dark } = plan;
      const y0 = keys[0].y;
      const y1 = keys[keys.length - 1].y;

      // Points down the route: close together where the line sweeps sideways, wider on straight runs.
      const xs = [];
      const ys = [];
      const push = (y) => {
        xs.push(xAt(y));
        ys.push(y);
      };
      let k = 0;
      for (let y = y0; y < y1; ) {
        push(y);
        while (k < keys.length - 2 && keys[k + 1].y <= y) k++;
        const a = keys[k];
        const b = keys[k + 1];
        const steep = Math.abs(b.x - a.x) / Math.max(1, b.y - a.y);
        y += steep > 2 ? 3 : steep > 0.3 ? 7 : 26;
      }
      push(y1);

      // Running length along the points.
      const n = xs.length;
      const cum = new Float32Array(n);
      for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);

      // Cut into pieces and write one smoothed <path> for each.
      const pieces = [];
      let from = 0;
      for (let i = 1; i < n; i++) {
        if (cum[i] - cum[from] >= PIECE || i === n - 1) {
          pieces.push({ from, to: i });
          from = i;
        }
      }
      while (group.childNodes.length < pieces.length) group.appendChild(document.createElementNS(NS, "path"));
      while (group.childNodes.length > pieces.length) group.removeChild(group.lastChild);
      pieces.forEach((piece, index) => {
        const { from: a, to: b } = piece;
        let d = `M${xs[a].toFixed(1)} ${ys[a].toFixed(1)}`;
        for (let i = a + 1; i < b; i++) {
          const mx = (xs[i] + xs[i + 1]) / 2;
          const my = (ys[i] + ys[i + 1]) / 2;
          d += `Q${xs[i].toFixed(1)} ${ys[i].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
        }
        d += `L${xs[b].toFixed(1)} ${ys[b].toFixed(1)}`;
        const el = group.childNodes[index];
        el.setAttribute("d", d);
        piece.el = el;
        piece.len = el.getTotalLength();
        piece.span = Math.max(0.001, cum[b] - cum[a]);
        el.style.strokeDasharray = `${piece.len} ${piece.len + 8}`;
        el.style.strokeDashoffset = piece.len + 2;
        el.style.visibility = "hidden";
      });
      active = -1;

      // Colour: matte gold on cream, logo gold inside dark sections.
      const stops = ['<stop offset="0" stop-color="#ae8c62"/>'];
      dark
        .filter(([a, b]) => b > a)
        .sort((p, q) => p[0] - q[0])
        .forEach(([a, b]) => {
          const o1 = Math.max(0, a / H).toFixed(5);
          const o2 = Math.min(1, b / H).toFixed(5);
          stops.push(
            `<stop offset="${o1}" stop-color="#ae8c62"/><stop offset="${o1}" stop-color="#c9a46a"/>`,
            `<stop offset="${o2}" stop-color="#c9a46a"/><stop offset="${o2}" stop-color="#ae8c62"/>`
          );
        });
      gradient.setAttribute("y2", H);
      gradient.innerHTML = stops.join("");

      // Checkpoint doodles sit on the line.
      plan.checkpoints.forEach((cp, i) => {
        const mark = marks[i];
        if (!cp || cp.y <= y0 || cp.y >= y1) {
          mark.style.display = "none";
          return;
        }
        const half = plan.size / 2;
        mark.style.display = "";
        mark.style.width = mark.style.height = `${plan.size}px`;
        mark.style.transform = `translate3d(${(xAt(cp.y, false) - half).toFixed(1)}px, ${(cp.y - half).toFixed(1)}px, 0)`;
        mark.classList.toggle("is-dark", dark.some(([a, b]) => cp.y >= a && cp.y <= b));
      });

      root.classList.toggle("is-mobile", plan.mobile);
      geo = { xs, ys, cum, pieces, y0, y1, W };
    }

    function update(s) {
      if (!geo) return;
      const { xs, ys, cum, pieces, y0, y1 } = geo;
      // The tip keeps pace with the reader: it starts just below the header and drifts to about
      // 60% of the way down the screen, so it reaches the end of the route (the footer stamp) as
      // that comes into view, however much footer lies below it.
      const scrollEnd = Math.max(1, Math.min(s.max, y1 - s.vh * 0.6));
      const p = reduce ? 1 : Math.min(1, Math.max(0, s.y / scrollEnd));
      const tipY = y0 + (y1 - y0) * p;

      // Point on the route at the tip.
      let lo = 0;
      let hi = ys.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] <= tipY) lo = mid;
        else hi = mid;
      }
      const f = Math.min(1, Math.max(0, (tipY - ys[lo]) / Math.max(0.001, ys[hi] - ys[lo])));
      const tipLen = cum[lo] + (cum[hi] - cum[lo]) * f;

      // Which piece holds the tip; pieces before it are complete, pieces after it are hidden.
      let now = pieces.length - 1;
      for (let i = 0; i < pieces.length; i++) {
        if (lo < pieces[i].to) {
          now = i;
          break;
        }
      }
      const a = active < 0 ? 0 : Math.min(active, now);
      const b = active < 0 ? pieces.length - 1 : Math.max(active, now);
      for (let i = a; i <= b; i++) {
        if (i === now) continue;
        const piece = pieces[i];
        piece.el.style.visibility = i < now ? "visible" : "hidden";
        piece.el.style.strokeDashoffset = i < now ? 0 : piece.len + 2;
      }
      const cur = pieces[now];
      const done = Math.min(1, Math.max(0, (tipLen - cum[cur.from]) / cur.span));
      cur.el.style.visibility = done > 0.002 ? "visible" : "hidden";
      cur.el.style.strokeDashoffset = (cur.len * (1 - done)).toFixed(1);
      active = now;

      // The pen at the tip, leaning the way the line is going.
      if (!reduce) {
        const x = xs[lo] + (xs[hi] - xs[lo]) * f;
        const i0 = Math.max(0, lo - 2);
        const i1 = Math.min(xs.length - 1, hi + 2);
        const angle = (Math.atan2(ys[i1] - ys[i0], xs[i1] - xs[i0]) * 180) / Math.PI - 90;
        // On mobile the line runs at the screen edge, so the pen is held more upright there
        // and stays in the gutter instead of lying across the text.
        const lean = Math.max(-42, Math.min(42, angle * 0.6)) * (plan.mobile ? 0.4 : 1) + (plan.mobile ? -38 : 0);
        pen.style.transform = `translate3d(${x.toFixed(1)}px, ${tipY.toFixed(1)}px, 0) rotate(${lean.toFixed(1)}deg)`;
        pen.style.opacity = p > 0.004 && p < 0.992 ? 1 : 0;
      }

      // Checkpoints draw in (and back out) with the line; steps and stamps arrive once.
      plan.checkpoints.forEach((cp, i) => cp && marks[i].classList.toggle("is-in", tipY >= cp.y - 4));
      plan.vias.forEach((v) => {
        if (v.done || tipY < v.y - 2) return;
        v.done = true;
        v.step?.setAttribute("data-reached", "");
        v.stamp?.setAttribute("data-reached", "");
      });
      if (plan.endEl && !plan.endDone && p >= 0.985) {
        plan.endDone = true;
        plan.endEl.setAttribute("data-reached", "");
      }
    }

    const unsubscribe = subscribe({ measure, prepare, update });
    return () => {
      unsubscribe();
      html.classList.remove("has-doodle");
    };
  }, []);

  return (
    <div className="lx-sd" ref={rootRef} aria-hidden="true">
      <svg className="lx-sd-svg" ref={svgRef} focusable="false">
        <defs>
          <linearGradient id="lx-sd-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ae8c62" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#lx-sd-ink)" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {CHECKPOINTS.map((name) => (
        <span key={name} className="lx-sd-mark" data-name={name} style={{ display: "none" }}>
          <Doodle name={name} size="100%" strokeWidth={2.6} />
        </span>
      ))}
      <span className="lx-sd-pen" ref={penRef}>
        <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" focusable="false">
          <path d="M2.2 27.8L4.4 20.2L20.6 4L26 9.4L9.8 25.6Z" />
          <path d="M2.2 27.8L9.2 20.8M17.2 7.4L22.6 12.8" />
        </svg>
      </span>
    </div>
  );
}
