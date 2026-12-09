import Reveal from "@/components/ui/Reveal.jsx";

// Layout pieces in the reference style: rounded "shell" sections on the paper page, a small pill
// label, a large serif heading (optionally in two tones) and a short note beside it.

// A page section: a rounded paper shell inside the page gutter.
//   tone: "paper" (default), "plain" (no shell background) or "dark" (charcoal shell)
export function Section({ id, labelledBy, tone = "paper", className = "", children, ...rest }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`lx-section is-${tone} ${className}`} {...rest}>
      <div className="lx-shell">{children}</div>
    </section>
  );
}

export function Pill({ children, className = "", as: Tag = "p" }) {
  return <Tag className={`lx-pill ${className}`}>{children}</Tag>;
}

// Heading text in two tones: `parts` = ["ink part", "softer part"], or plain `text`.
export function TwoTone({ parts, text }) {
  if (!parts) return text;
  return (
    <>
      {parts[0]} <span className="lx-tone-2">{parts[1]}</span>
    </>
  );
}

// Section header.
//   layout "stack" (default): pill, then the heading with the note beside it on wide screens
//   layout "split": pill on the left, a large statement on the right (the reference "About" block)
export function SectionHeader({ id, label, title, parts, note, layout = "stack", as: Tag = "h2", className = "" }) {
  return (
    <Reveal group className={`lx-sh is-${layout} ${className}`}>
      {label && <Pill className="lx-fade">{label}</Pill>}
      <div className="lx-sh-body">
        <Tag id={id} className={`lx-fade ${layout === "split" ? "lx-statement" : "lx-h2"}`} style={{ "--i": 1 }}>
          <TwoTone parts={parts} text={title} />
        </Tag>
        {note && <div className="lx-sh-note lx-fade" style={{ "--i": 2 }}>{note}</div>}
      </div>
    </Reveal>
  );
}
