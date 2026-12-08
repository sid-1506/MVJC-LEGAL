import Reveal from "@/components/ui/Reveal.jsx";
import SplitLines from "@/components/ui/SplitLines.jsx";

// Section heading: the section's name in giant capitals (`eyebrow`, the heading itself), a
// hairline that draws across, then the statement in capitals with its *starred* words in bold.
// Optional children (a short note, a link) sit beside the statement on wide screens.
// They always arrive in that order.
export default function SectionHead({ eyebrow, title, as = "h2", children, className = "", id }) {
  return (
    <Reveal group className={`lx-head ${className}`}>
      <SplitLines as={as} id={id} className="lx-giant" text={eyebrow} />
      <span className="lx-head-rule lx-rule-draw" style={{ "--d": "120ms" }} aria-hidden="true" />
      <div className="lx-head-body">
        {title && <SplitLines as="p" className="lx-statement" text={title} style={{ "--d": "160ms" }} />}
        {children && <div className="lx-head-text lx-fade" style={{ "--i": 4 }}>{children}</div>}
      </div>
    </Reveal>
  );
}
