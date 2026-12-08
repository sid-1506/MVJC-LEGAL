# MVJC Consultancy & Legals — workspace

```
MVJC LEGAL/
├── mvjc-website/          The live website (React + Vite front end, Express API).
│                          Setup and run instructions: mvjc-website/README.md
├── brand/
│   ├── mvjc-logo-original.jpg         Original logo file from the client. Never redraw it.
│   └── mvjc-legal-consultancy-logo/   Logo files (SVG, PNG) the website copies as supplied
├── docs/                  Business documents the site copy is based on
│                          (kept local only, not uploaded to GitHub)
│   ├── MVJC_Consultancy_Legals_Framework_SOP.docx
│   └── MVJC_How_MVJC_Works_Team_Brief.docx
└── archive/
    └── static-prototype/  First static HTML version, kept for reference only
        ├── site/          Generated pages (index, about, services)
        └── generator/     Python scripts that generated them
```

All active work happens in `mvjc-website/`. Nothing in `archive/` is used by the live site.
