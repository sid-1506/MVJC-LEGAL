// One line-icon set for the whole site (brief, section 8): 24px grid, 1.6px stroke, round ends.
// <Icon name="building" size={24} />. Decorative: the text beside an icon always says what it is.
const PATHS = {
  building: (<><path d="M4 21V5l8-3v19" /><path d="M12 8l8 3v10" /><path d="M2 21h20" /><path d="M7.5 8h1.5M7.5 12h1.5M7.5 16h1.5M15.5 13h1.5M15.5 17h1.5" /></>),
  document: (<><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /><path d="M9 13h8M9 17h6" /></>),
  badge: (<><circle cx="12" cy="9" r="6" /><path d="M9 14.4 7.6 22l4.4-2.4 4.4 2.4-1.4-7.6" /><path d="M9.6 9.1l1.7 1.7 3.2-3.3" /></>),
  certificate: (<><rect x="3" y="4" width="18" height="13" rx="1.5" /><path d="M7 8.5h10M7 12h5" /><circle cx="16.5" cy="15.5" r="2.3" /><path d="M15.2 17.4 14.6 21l1.9-1 1.9 1-.6-3.6" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M8.6 15.2l2.2 2.2 4.6-4.6" /></>),
  receipt: (<><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><path d="M9 7h6M9 11h6M9 15h4" /></>),
  heart: (<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />),
  chart: (<><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /><path d="M15 8h4v4" /></>),
  flag: (<><path d="M5 22V3" /><path d="M5 4h12l-2.2 4L17 12H5" /></>),
  shield: (<><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z" /><path d="M8.6 12l2.4 2.4 4.4-4.6" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>),
  users: (<><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.9 3.1-6 7-6s7 2.1 7 6" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.2c2.4.6 4 2.6 4 5.8" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></>),
  message: (<><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12.5h5" /></>),
  bell: (<><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>),
  map: (<><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" /><path d="M9 4v14M15 6v14" /></>),
  pen: (<><path d="M4 20l4-1L19 8l-3-3L5 16z" /><path d="M14 7l3 3" /></>),
  refresh: (<><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 3v5h5" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 21v-5h-5" /></>),
  trend: (<><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>),
  store: (<><path d="M3 9l1.5-5h15L21 9" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M5 12v9h14v-9" /><path d="M10 21v-5h4v5" /></>),
  bag: (<><path d="M5 8h14l-1 13H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>),
  factory: (<><path d="M3 21V10l5 3.5V10l5 3.5V5h4l1.5 9v7" /><path d="M2 21h20" /><path d="M7 17h2M12 17h2" /></>),
  pill: (<><rect x="2.6" y="8.6" width="18.8" height="6.8" rx="3.4" transform="rotate(-45 12 12)" /><path d="M8.6 8.6l6.8 6.8" /></>),
  utensils: (<><path d="M7 2v20" /><path d="M4 2v6a3 3 0 0 0 6 0V2" /><path d="M17.5 22V2c-2.2 1.2-3.5 3.6-3.5 7v4h3.5" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3" /><path d="M3 13h18" /></>),
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6v.5" /><path d="M12 17.2v.3" /></>),
  download: (<><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 21h16" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>),
  pin: (<><path d="M12 22s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>),
  video: (<><rect x="2" y="6" width="14" height="12" rx="2" /><path d="M16 10l6-3v10l-6-3" /></>),
  whatsapp: (<><path d="M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.3 3.2z" /><path d="M9 8.3c-.4 1 .1 2.6 1.6 4.1s3.1 2 4.1 1.6l.7-1.2-1.7-1-.8.7c-.6-.2-1.7-1.3-1.9-1.9l.7-.8-1-1.7z" /></>),
  phone: (<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />),
  compass: (<><circle cx="12" cy="12" r="9" /><path d="M15.6 8.4 13.6 13.6 8.4 15.6 10.4 10.4z" /></>),
  check: (<path d="M5 12.5l4.5 4.5L19 7.5" />),
  arrowUpRight: (<><path d="M7 17L17 7" /><path d="M8.5 7H17v8.5" /></>),
  arrowRight: (<><path d="M4 12h16" /><path d="M14 6l6 6-6 6" /></>),
  chevronDown: (<path d="M6 9l6 6 6-6" />),
  chevronRight: (<path d="M9 6l6 6-6 6" />),
  close: (<path d="M6 6l12 12M18 6L6 18" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
};

export const ICON_NAMES = Object.keys(PATHS);

export default function Icon({ name, size = 24, className = "", strokeWidth = 1.6 }) {
  return (
    <svg
      className={`lx-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] || null}
    </svg>
  );
}
