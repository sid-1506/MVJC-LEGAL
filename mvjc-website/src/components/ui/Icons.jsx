// Small interface icons, drawn as SVG so they look the same on every device
// (arrow and tick characters render as emoji on some phones).
const base = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };

// The ↗ arrow used on buttons and links.
export function Arrow({ className = "" }) {
  return (
    <svg className={`lx-arrow ${className}`} viewBox="0 0 12 12" strokeWidth="1.5" {...base}>
      <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
    </svg>
  );
}

// A plain → arrow ("Learn More").
export function ArrowRight({ className = "" }) {
  return (
    <svg className={`lx-arrow ${className}`} viewBox="0 0 12 12" strokeWidth="1.5" {...base}>
      <path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
    </svg>
  );
}

// A small down chevron ("Scroll to explore").
export function ChevronDown({ className = "" }) {
  return (
    <svg className={`lx-arrow ${className}`} viewBox="0 0 12 12" strokeWidth="1.5" {...base}>
      <path d="M2.5 4.5L6 8l3.5-3.5" />
    </svg>
  );
}

export function Check({ className = "" }) {
  return (
    <svg className={`lx-check ${className}`} viewBox="0 0 12 12" strokeWidth="1.8" {...base}>
      <path d="M2 6.5l2.8 2.8L10 3.2" />
    </svg>
  );
}

export function PhoneIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base}>
      <path d="M6.6 3.5h2.6l1.5 4.2-2 1.5a12 12 0 0 0 6.1 6.1l1.5-2 4.2 1.5v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base}>
      <path d="M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.3 3.2z" />
      <path d="M9 8.3c-.4 1 .1 2.6 1.6 4.1s3.1 2 4.1 1.6l.7-1.2-1.7-1-.8.7c-.6-.2-1.7-1.3-1.9-1.9l.7-.8-1-1.7z" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" strokeWidth="1.6" {...base}>
      <path d="M4 4l10 10M14 4L4 14" />
    </svg>
  );
}
