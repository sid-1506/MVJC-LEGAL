import { SITE } from "@/config/site.js";

// The MVJC Legal Consultancy logo, always from the supplied SVG files (public/brand), never
// redrawn, recoloured or stretched. Width and height are set so nothing shifts while it loads.
const FILES = {
  "horizontal-gold": { src: "/brand/logo-horizontal-gold.svg", width: 898, height: 360 },
  "horizontal-dark": { src: "/brand/logo-horizontal-dark.svg", width: 898, height: 360 },
  "stacked-gold": { src: "/brand/logo-stacked-gold.svg", width: 670, height: 678 },
  "icon-gold": { src: "/brand/icon-gold.svg", width: 296, height: 296 },
  "icon-burgundy": { src: "/brand/icon-burgundy.svg", width: 296, height: 296 },
};

export const logoSrc = (variant) => FILES[variant].src;

// decorative: for a second copy next to a labelled one, or a watermark (empty alt).
export default function Logo({ variant = "horizontal-gold", decorative = false, className = "", ...rest }) {
  const f = FILES[variant];
  return <img className={className} src={f.src} width={f.width} height={f.height} alt={decorative ? "" : SITE.brandName} decoding="async" {...rest} />;
}
