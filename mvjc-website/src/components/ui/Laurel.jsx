// Small laurel-wreath badge around a short label (hero, right side).
export default function Laurel({ children }) {
  return (
    <div className="lx-laurel">
      <svg viewBox="0 0 24 48" className="lx-laurel-leaf" aria-hidden="true">
        <path d="M18 4 C6 12 4 32 18 44" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 12 l-5 -2 M8 20 l-5 0 M8 28 l-5 2 M10 36 l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span>{children}</span>
      <svg viewBox="0 0 24 48" className="lx-laurel-leaf flip" aria-hidden="true">
        <path d="M18 4 C6 12 4 32 18 44" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 12 l-5 -2 M8 20 l-5 0 M8 28 l-5 2 M10 36 l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
