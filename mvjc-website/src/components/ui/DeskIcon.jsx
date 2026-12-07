// Line icons for the desk tiles beside the five steps.
export default function DeskIcon({ name }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "food")
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path {...common} d="M10 34h44M14 34a18 18 0 0 1 36 0M32 16v-4M8 42h48v4H8z" />
      </svg>
    );
  if (name === "pharma")
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path {...common} d="M24 8h16M26 8v16L14 48a6 6 0 0 0 5 8h26a6 6 0 0 0 5-8L38 24V8M20 40h24" />
      </svg>
    );
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path {...common} d="M8 56V30l14 8v-8l14 8v-8l14 8V12h6v44zM8 56h48M16 46h6M28 46h6M40 46h6" />
    </svg>
  );
}
