# Client brief vs current website

Compares the client's "MVJC Website Brief for Developer" (9 Dec 2026, 21 pages) with the website on branch `site-redesign` (9 Dec 2026). Nothing in the code has been changed.

**In short:** the brief asks for a much larger site than we have. We have 4 pages (Home, About, Services, Contact). The brief lists about 150 pages: 8 category pages, roughly 126 service pages, 4 journey pages and the rest. It also asks for a CMS (WordPress or similar) so staff can edit content. Phase 1 alone needs about 40 pages. Several things the site says today also contradict the brief (section 1).

---

## 1. Where the website says something different

| Topic | Brief | Website now |
| --- | --- | --- |
| Meaning of MVJC | Mastery. Vision. **Justice.** Clarity. | Mastery · Vision · **Journey** · Clarity (About, Meaning section, footer) |
| Brand name | "MVJC", with the meaning on every page and in the logo | "MVJC Legal Consultancy" (logo), "MVJC Consultancy & Legals Pvt Ltd" (footer, disclaimer) |
| Tagline | "Your Business. Your Vision. Our Clarity." (this one only) | "From Business Formation to Business Growth" (hero, footer, page titles) |
| Second line, brand description | "From Incorporation to Compliance, We Guide Every Step." plus a fixed one-paragraph description | Not used; different text in the footer and on About |
| Home hero | "Your Business Journey Begins with Clarity.", fixed supporting text, [Book a Consultation] [Explore Our Services], trust line | Different headline and text, Enquiry and WhatsApp buttons, rotating warning questions |
| Services | 8 categories, about 126 services. Priority order: Incorporation, Legal & Documentation, IPR, Licences, Compliance | 7 groups, about 40 items. GST and Trademark are tagged "Most requested" |
| Who does the work | Done "through independent advocates / CAs / CSs **engaged by MVJC**". A "Handled by" label on every service | Disclaimer says the professional is "engaged by **the client**" and that MVJC "does not provide legal advice or legal representation". The brief does list Legal Opinions and Litigation (through advocates) |
| Footer disclaimer | "MVJC is a private consultancy and is not affiliated with any government department. Government fees are charged as applicable and are separate from our professional fees." | A different, longer disclaimer |
| Consent text | "I agree to be contacted by MVJC by phone, email or WhatsApp about my enquiry." | Different wording |
| Process steps | Understand, Plan, Execute, Maintain, Grow | Talk to us, Map requirements, Proposal, Paperwork, Support after delivery |
| Colours | Navy (#0F2747) as the main colour, muted gold accent, white and off-white backgrounds ("follow the logo if it differs") | Dark charcoal photos, cream and gold. No navy |
| Fonts | Serif headings (Playfair, Cormorant or Libre Baskerville), sans-serif body | Sans-serif headings (Gilroy / Plus Jakarta Sans), DM Sans body |
| Photos | Avoid gavels and scales. Prefer real team and office photos, Indian settings, documents, meetings | Lady Justice statue on the Home hero; gavels on Services, Contact, the About block and one card |
| Look | Must not feel like a marketing site | A 15-second repeating popup, a loading screen, a scrolling word band and warning questions. None of these is in the brief |

## 2. In the brief but not on the website

**Pages**
- 8 category pages and about 126 service pages, each with: at-a-glance box (timeline, "fees from ₹", handled by), overview, eligibility, benefits, documents checklist, process, deliverables, government vs professional fees, 6–10 FAQs, related services, form with the service pre-selected
- 4 journey pages: Start a Business, Protect Your Brand, Get Licensed, Stay Compliant
- Who We Serve (11 client types)
- Resources: 10–15 articles, PDF checklists, compliance calendar, central FAQ page
- /consultation: booking with date and time slot, choice of call / video / office visit
- /thank-you, a custom 404 page, an optional Careers page
- Separate legal pages: /privacy-policy, /terms, /disclaimer, /refund-policy. The site has only placeholders on the Contact page, and no refund policy

**Header, menu and footer**
- 6 menu items (adds Who We Serve, Resources, Consultation) and a Services mega menu with 8 columns and journey links
- Top strip with phone and email
- Mobile bottom bar with 3 buttons: Call, WhatsApp, **Enquire**. The site has Call and WhatsApp only
- 4-column footer: categories, popular services, a Company column, address, map link

**Home sections not on the site**
- Journey cards: "Tell Us Where You Are…"
- 5 large and 3 small category cards
- "Why Businesses Choose MVJC", 6 points
- Who We Serve chips
- "Not Sure Where to Start?" (quiz, checklist download, calendar)
- Latest articles
- Final call to action with the brief's copy

**About page:** founder's message with photo, mission and vision, team members with qualifications, professional network, office photos and address.

**Features and SEO**
- Spam protection (reCAPTCHA)
- Lead delivery: email to the firm, auto-reply to the client, a copy in a Google Sheet or CRM. Today the site only saves enquiries to a file on its own server, and on Vercel the forms cannot send at all
- WhatsApp message that names the page the visitor is on
- Gated PDF downloads
- Site search
- Disclaimer popup on the first visit ("I Agree · Leave"), cookie banner
- Google Analytics 4, Search Console, conversion tracking, Google Reviews widget
- Contact form field "Preferred contact time", a response-time line, an embedded map
- Schema: LocalBusiness, FAQPage, BreadcrumbList, Article. The site has ProfessionalService only
- Page titles in the format "Service in India | Fees, Process & Documents | MVJC"
- Business email on the domain, daily backups, 301 redirects

**Phase 2 (later):** structure quiz, compliance calendar with reminders, fee estimator, client portal, Hindi, live chat.

## 3. On the website but not in the brief

- Loading screen with stamp; agent popup every 15 seconds; health check and warning questions; scroll doodle; scrolling word band
- Packages (Startup Launch Pack, Compliance Care, and others). The brief has only one optional package box per journey page
- Figures: 5-step process, 7 sector desks, 1 Relationship Manager, 30·15·7-day reminders. Per the brief, keep only what the firm actually delivers
- Trademark mark types and the ™ / ® explainer

## 4. Content the client must send (brief's own list)

- Logo files and colours
- Address, email, office hours
- Team photos, names and qualifications
- Founder's message
- Real figures
- 3–6 testimonials with consent
- Fees and timelines for the top 20 services
- Checklists for the top 10 services
- Legal pages reviewed by an advocate. The brief asks for an advocate to review all copy before launch

## 5. Decisions to settle with the client first

1. **Meaning of the name:** Justice or Journey? The logo and the whole site use Journey today.
2. **Name and logo:** "MVJC" alone, or "MVJC Legal Consultancy"? Does "Legals" in the company name fit the brief's rule against presenting MVJC as a law firm?
3. **Platform:** the brief asks for WordPress or another CMS. Do we rebuild on a CMS, or add a CMS to the current React site?
4. **Who engages the professionals:** MVJC or the client? The disclaimer depends on the answer.
5. **Look:** navy and serif headings with lighter photos (the brief), or the current dark gold design?
