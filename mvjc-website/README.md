# MVJC Legal & Business Consultancy: website

The website for MVJC (Mastery. Vision. Justice. Clarity.), a business registration, documentation,
licensing and compliance consultancy. MVJC is not a law firm: legal work is done through independent
advocates, tax and audit work through Chartered Accountants, and ROC certification through Company
Secretaries. Site copy must not promise guaranteed approvals. The footer disclaimer stays on every page and
under every form. Forms never ask for PAN, Aadhaar or documents.

The content follows the client's "MVJC Website Brief for Developer" (9 Dec 2026). The brief's CMS
(section 7) is not built: content lives in the files listed under "Common edits".

Stack:
- Front end: React 18 with Vite 5 and react-router-dom 6.
- Enquiry API: a small Express 4 server.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the site on http://localhost:3000 and the API on port 3001. Vite forwards `/api` requests to the API. |
| `npm run build` | Build the production site into `dist/` (one HTML file per page) |
| `npm start` | Serve `dist/` and the API together, in production mode, on `PORT` (default 3001) |
| `python3 scripts/build-images.py` | Rebuild the web images in `public/images/photos` from the originals in `assets-src/`. Needs Pillow. |

## Hosting

The site can run in two ways.

- **With the Express server (`npm start`):** serves the built site and the enquiry API together. Enquiries are saved to `server/data/enquiries.jsonl`. Unknown addresses get the "Page not found" page with status 404.
- **On Vercel (static):** set the project's Root Directory to `mvjc-website`. Vercel runs `npm run build` and serves `dist/`. The build writes one HTML file per page (`dist/about.html`, `dist/services/intellectual-property/trademark-registration.html` and so on) with that page's own title, description and structured data, plus `404.html`, and, once `SITE.url` is set, `robots.txt` and `sitemap.xml`. `vercel.json` serves them at clean addresses. Vercel publishes the `main` branch to the live address; every other branch gets a preview address.

**The enquiry API does not run on Vercel.** Vercel serves only the built files, so the forms cannot send there; they show the error with the Call and WhatsApp links instead. Before relying on the forms on Vercel, decide where enquiries should go (see "Still to confirm").

## Folder structure

```
index.html              Page shell: fonts, favicon, the loading cover
vite.config.js          Aliases, the /api dev proxy, per-page HTML files, .br/.gz copies of the build
vercel.json             Clean addresses and cache headers on Vercel

shared/
  routes.js             Every page: address, kind, title tag, description, breadcrumb (browser, build and server)
  seo.js                Head tags per page: canonical, Open Graph, structured data; robots.txt and sitemap.xml
  enquiry.js            Form options, which fields each form needs, validation (browser and server)

server/                 Express: API routes and, in production, the built site with per-page head tags

src/
  App.jsx               Routes and page layout
  config/
    site.js             Brand, phone, WhatsApp, email, address, fixed wording (disclaimers, consent line,
                        fees note), WhatsApp messages, analytics ID, testimonials, About-page details
    navigation.js       Header, footer and legal links
  data/
    catalogue.js        The 8 service categories and their 126 services (one page each), mega menu, footer lists
    service-content.js  Content for each service page (overview, documents, process, fees, FAQs); all optional
    journeys.js         Start a Business, Protect Your Brand, Get Licensed, Stay Compliant
    audiences.js        Who We Serve
    home.js, about.js   Page copy
    faq.js, resources.js, legal.js
  pages/                One file per page template (Home, Category, Service, Journey, Contact, ...)
  sections/home/        The home page sections, in the brief's order
  components/
    layout/             Header, mega menu, mobile menu, search, footer, Call/WhatsApp/Enquire bar,
                        page banner, loading screen, disclaimer, cookie banner, callback popup
    blocks/             FAQ, closing call to action, service and article cards
    forms/              Enquiry (short and full), quick enquiry, consultation booking, shared fields
    ui/                 Brand mark, logo, icons, photo, section, pill, breadcrumbs, stamp, reveal
  hooks/                Page head tags, current route, form sending, focus trap, scroll lock
  lib/                  Contact links, analytics, search index, storage, small shared state
  styles/               tokens.css, base.css, components/, sections/home.css, pages/pages.css, motion.css (last)

public/                 Fonts, logo files, favicon and web images (sources in images/CREDITS.txt)
assets-src/             Original photos used by scripts/build-images.py
```

The `@` alias points to `src/` and `@shared` points to `shared/`.

## Look and layout

The layout follows the client's reference: a light paper page, rounded section shells and cards, small pill
labels, large sans-serif headings (Inter Tight) whose second half is in a softer tone, round ↗ buttons, a
three-card block with a photo card and stacked photos, and a row of figures. The palette is unchanged: paper,
near-black ink, charcoal, and the logo's gold and burgundy as accents. No gavels, scales or statues.

## Common edits

- **Phone, WhatsApp, email, address, hours, map:** `src/config/site.js`. A value left as `null` hides the part of the site that needs it.
- **Services and categories:** `src/data/catalogue.js`. A new service gets its page, menu entry, search entry, title and sitemap entry automatically.
- **A service page's content:** `src/data/service-content.js`. Every field is optional; a section without content is not shown. Fees show "Get a quote" until `feeFrom` is set.
- **Articles and checklists:** `src/data/resources.js`. Each article gets its own page.
- **Testimonials, Google rating, trust figures, founder, team:** `src/config/site.js`. Hidden while empty.
- **Google Analytics:** set `ANALYTICS.ga4Id` in `src/config/site.js`. The cookie banner then appears and analytics loads only after "Accept". Form sends, call clicks and WhatsApp clicks are recorded as events.
- **Form options and validation:** `shared/enquiry.js`.
- **Colours and fonts:** `src/styles/tokens.css`.

## Still to confirm before launch

- **Logo with the new name.** The supplied logo still reads "MVJC Legal Consultancy". Until a new one arrives, the site shows the supplied icon with "MVJC Legal & Business Consultancy" set in text.
- **Wording drafted by the developer, for the client to approve:** the "Justice" line on About (`src/data/about.js`), the client-type descriptions and service lists on Who We Serve (`src/data/audiences.js`, apart from the pharmaceutical list, which is the brief's), the fees note on service pages (`FEES_NOTE`), the consultation and thank-you steps.
- **Email, office address, hours, map and the live web address** are `null` in `src/config/site.js`.
- **Privacy Policy, Terms, Disclaimer, Refund Policy:** the brief asks for advocate-drafted text. Each page currently says the final text is being prepared (`src/data/legal.js`).
- **Service page content:** fees, timelines, documents, processes and most FAQs (brief, section 5) for each service.
- **Real figures, testimonials and the Google Business Profile** (brief, sections 3.2 and 3.8).
- **Articles and PDF checklists** (brief, section 6), and the structure quiz and compliance calendar (section 7).
- **Where enquiries go when hosted on Vercel** (email or Google Sheet backend, reCAPTCHA keys), and the GA4 ID.
- Confirm the licences for the stock photos in `public/images/CREDITS.txt`.
