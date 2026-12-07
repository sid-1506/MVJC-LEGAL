import { SECTORS } from "./sectors.js";

// Real facts from the brief only. No invented years, counts or awards.
export const STATS = [
  { value: 5, label: "Step process, from first call to after-service" },
  { value: 7, label: "Specialist sector desks" },
  { value: 1, label: "Relationship Manager for every client" },
  { value: "30·15·7", label: "Days: reminders before each due date" },
];

// Three sector photos for the curved strip (same photos as the Services page sector desks).
export const CURVE_PANELS = ["hospitality", "food", "import-export"].map((key) => {
  const s = SECTORS.find((x) => x.img === key);
  return { img: key, alt: s.alt, label: s.name };
});

// Desk tiles beside the five steps.
export const DESKS = [
  { title: "Food & Hospitality", icon: "food" },
  { title: "Pharma & Cosmetics", icon: "pharma" },
  { title: "Manufacturing & Export", icon: "factory" },
];
