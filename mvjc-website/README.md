# MVJC Consultancy & Legals: website

The marketing website for MVJC, a business setup, licensing and compliance consultancy.
MVJC is not a law firm. Site copy must not promise "legal services" or guaranteed approvals.
The disclaimer must stay on every page. The enquiry form must never ask for PAN, Aadhaar or documents.

Stack:
- Front end: React 18 with Vite 5 and react-router-dom 6.
- Enquiry API: a small Express 4 server.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the site on http://localhost:5173 and the API on port 3001. Vite forwards `/api` requests to the API. |
| `npm run build` | Build the production site into `dist/` |
| `npm start` | Serve `dist/` and the API together, in production mode, on `PORT` (default 3001) |
| `python3 scripts/build-images.py` | Rebuild the web images in `public/` from the originals in `assets-src/`. Needs Pillow. |

## Folder structure

```
index.html              Page shell: fonts, favicon, loading splash markup
vite.config.js          Path aliases and the /api dev proxy
jsconfig.json           The same aliases, for the editor

shared/
  enquiry.js            Enquiry form options, field limits and validation, used by both the browser and the server

server/
  index.js              Starts the server
  app.js                Express app: API routes and, in production, the built site
  config.js             Paths, port and environment
  routes/enquiry.js     POST /api/enquiry
  lib/enquiry-store.js  Saves enquiries to server/data/enquiries.jsonl (git-ignored)

src/
  main.jsx              Entry point: loads styles, mounts the app, runs the splash
  App.jsx               Routes and page layout
  config/
    site.js             Business name, phone, WhatsApp, email, address, hours, disclaimer
    navigation.js       Header, footer and policy links
  data/                 Page content (services, sectors, process steps, home page stats)
  pages/                One file per route; each one only arranges sections
  sections/             The page sections, grouped by page (home/, services/, contact/)
  components/
    layout/             Header with mobile menu, footer, quick-action bar, page heading, scroll-to-top
    ui/                 Small reusable pieces (Reveal, CountUp, ScrollBadge, icons)
    forms/              Enquiry form
  hooks/                Media query, scroll lock, focus trap, scroll parallax
  lib/                  Helpers: reduced-motion check, tel/mailto/WhatsApp links, splash, formatting
  styles/
    index.css           Imports every partial, in order
    tokens.css          Colours, fonts, widths
    base.css            Reset, type and layout utilities
    components/         One file per shared component
    sections/home/      One file per home page section
    pages/              Services and Contact page styles
    motion.css          Reveal and entrance animations, and reduced-motion overrides (must stay last)

public/                 Files served as-is: favicon and web images (sources listed in images/CREDITS.txt)
assets-src/             Original images used by scripts/build-images.py (retired/ holds unused originals)
scripts/                Image build and background-removal tools
```

The `@` alias points to `src/` and `@shared` points to `shared/`. For example: `import { SITE } from "@/config/site.js"`.

## Common edits

- **Phone, WhatsApp, email, address or office hours:** edit `src/config/site.js`. The header, footer, contact page and quick-action bar all read from this file.
- **Menu links:** edit `src/config/navigation.js`.
- **Services, sectors, packages and process steps:** edit the files in `src/data/`.
- **Enquiry form options and validation:** edit `shared/enquiry.js`. The browser form and the server both use this file.
- **Colours and fonts:** edit `src/styles/tokens.css`.
- **Styles:** each component or section has its own CSS file, and its tablet (680px and up) and desktop (960px and up) rules come at the end of that file. Keep `motion.css` imported last in `src/styles/index.css`.

## Still to confirm before launch

- The email address, office address and office hours are placeholders, marked PENDING in `src/config/site.js`.
- The policy text in `src/sections/contact/Policies.jsx` is a placeholder.
- Confirm the licences for the stock photos listed in `public/images/CREDITS.txt`.
