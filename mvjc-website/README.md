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
| `npm run dev` | Start the site on http://localhost:3000 and the API on port 3001. Vite forwards `/api` requests to the API. |
| `npm run build` | Build the production site into `dist/` |
| `npm start` | Serve `dist/` and the API together, in production mode, on `PORT` (default 3001) |
| `python3 scripts/build-images.py` | Rebuild the web images in `public/` from the originals in `assets-src/`. Needs Pillow. |

## Folder structure

```
index.html              Page shell: fonts, favicon, the first-visit loading cover
vite.config.js          Path aliases, the /api dev proxy, head tags, .br/.gz copies of the build
jsconfig.json           The same aliases, for the editor

shared/
  enquiry.js            Enquiry form options, field limits and validation, used by the browser and the server
  seo.js                Head tags for each page: title, description, Open Graph, structured data, title-photo preload

server/
  index.js              Starts the server
  app.js                Express app: API routes and, in production, the built site with per-page head tags
  config.js             Paths, port and environment
  routes/enquiry.js     POST /api/enquiry
  routes/seo.js         robots.txt and sitemap.xml
  lib/enquiry-store.js  Saves enquiries to server/data/enquiries.jsonl (git-ignored)
  lib/compress.js       Sends the pre-compressed build files

src/
  main.jsx              Entry point: loads styles and mounts the app
  App.jsx               Routes and page layout
  config/
    site.js             The one place for business details: name, phone, WhatsApp, email, address, hours,
                        disclaimer, the seven service groups, featured services, packages, testimonials
    navigation.js       Pages (path, title, description, title photo), header, footer and policy links
  data/                 Page content: home, about, FAQ, process steps, sectors, photo lists (heroes.js, photos.js)
  pages/                One file per route; each one only arranges sections
  sections/             Page sections, grouped by page (home/, about/, services/, contact/, shared/)
  components/
    layout/             Header and mobile menu, footer, Call and WhatsApp buttons, page title block,
                        loading screen, callback popup, scroll line
    ui/                 Small reusable pieces: SectionHead, HeroPhoto, Photo, Reveal, CountUp, icons, logo, stamp
    forms/              Enquiry form
  hooks/                Media query, scroll lock, focus trap, open-enquiry, page head tags
  motion/               One shared scroll loop, reveal-on-scroll and the reduced-motion check
  lib/                  Helpers: tel and WhatsApp links, formatting, small shared state
  styles/
    index.css           Imports every partial, in order
    tokens.css          Colours, fonts, widths
    base.css            Reset, type, section headings, hairline boxes, layout utilities
    components/         One file per shared component
    sections/home/      One file per home page section (the hero rules also cover the inner-page title blocks)
    pages/              About, Services and Contact sections
    motion.css          Reveal and entrance animations, and reduced-motion overrides (must stay last)

public/                 Files served as-is: fonts, logo files, favicon and web images (sources in images/CREDITS.txt)
assets-src/             Original photos used by scripts/build-images.py (retired/ holds unused originals)
scripts/                Image build (build-images.py) and a background-removal tool that is no longer needed
```

The `@` alias points to `src/` and `@shared` points to `shared/`. For example: `import { SITE } from "@/config/site.js"`.

## Look and layout

Every section follows the same pattern: a very large section name in capitals, a hairline with a short
heavy start, then one statement in capitals with the key words in bold (`SectionHead.jsx`). Content sits in
flat hairline boxes with a small plus mark, in photo cards, or in hairline rows. Pages are warm paper
(`--cream`) with near-black ink; title blocks, the footer and a few cards are charcoal with dark photographs.
The logo's gold and burgundy are used only as accents. Nothing has rounded corners.

Each page opens with a full-width photograph behind the title. The Home title block also holds the rotating
"Ask yourself" questions (bottom left) and the two main buttons (bottom right).

## Common edits

- **Phone, WhatsApp, email, address or office hours:** edit `src/config/site.js`. The header, footer, contact page, popup and Call/WhatsApp buttons all read from this file. A value left as `null` hides the part of the page that needs it.
- **Services, featured services, packages, testimonials:** also `src/config/site.js`.
- **Menu links and page titles:** edit `src/config/navigation.js`.
- **Home, About, FAQ, process and sector text:** edit the files in `src/data/`.
- **Enquiry form options and validation:** edit `shared/enquiry.js`. The browser form and the server both use this file.
- **Colours and fonts:** edit `src/styles/tokens.css`.
- **Photographs:** put the original in `assets-src/dark/` (or `assets-src/sectors/`), add it to `scripts/build-images.py`, run the script, then list it in `src/data/heroes.js` (title photos) or `src/data/photos.js` (cards) and in `public/images/CREDITS.txt`. Do not use photographs of people.
- **Styles:** each component or section has its own CSS file. Rules are written for phones first; wider layouts follow at the end of each file (600px, 768px, 1024px and up). Keep `motion.css` imported last in `src/styles/index.css`.

## Still to confirm before launch

- Email address, office address, office hours and the live web address are `null` in `src/config/site.js` (marked `TODO: client to provide`). The parts of the site that need them stay hidden until they are filled in.
- `TESTIMONIALS` in `src/config/site.js` is empty, so the testimonials section is hidden. Add only real, approved quotes.
- The figures on the site describe how MVJC works (5 steps, 7 sector desks, 1 Relationship Manager, 30-15-7 day reminders). No client counts or ratings are shown; add them only when the client supplies real numbers.
- The policy text in `src/sections/contact/Policies.jsx` is a placeholder.
- Confirm the brand name shown on the site against the registered legal name used in the footer and disclaimer.
- Confirm the licences for the stock photos listed in `public/images/CREDITS.txt`.
