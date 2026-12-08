import { useReveal } from "@/motion";

// Adds "is-in" once the element enters the viewport (about 15% visible, once).
// By default the element itself fades up; with group it only switches its children on:
// anything inside with .lx-fade, .lx-word, .lx-settle, .lx-rule-draw or a doodle.
// `i` staggers items in a group, `delay` is in milliseconds.
export default function Reveal({ as: Tag = "div", className = "", group = false, i, delay, style, children, ...rest }) {
  const [ref, inView] = useReveal();
  const vars = { ...style };
  if (i !== undefined) vars["--i"] = i;
  if (delay) vars["--d"] = `${delay}ms`;
  return (
    <Tag ref={ref} className={`${group ? "" : "lx-fade"} ${inView ? "is-in" : ""} ${className}`} style={vars} {...rest}>
      {children}
    </Tag>
  );
}
