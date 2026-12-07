"""Assemble the three static pages of the MVJC site from shared partials.
All copy comes from the team brief (MVJC_How_MVJC_Works_Team_Brief.docx)."""
import os, sys

OUT = sys.argv[1]

def icon(body, cls=""):
    c = f' class="{cls}"' if cls else ""
    return (f'<svg{c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{body}</svg>')

I = {
    "arrow": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "phone": '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    "wa": '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9.2 8.6c-.3 2.9 3.1 6.3 6 6l.9-1.4-1.9-1-.9.7a5 5 0 0 1-2.4-2.4l.7-.9-1-1.9z" fill="currentColor" stroke-width="1"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    "pin": '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    "ok": '<circle cx="12" cy="12" r="10"/><path d="M7.5 12.3l3 3 6-6.3"/>',
    "food": '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1-3 3.5-3 6.5V13h3v8"/>',
    "hotel": '<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    "pharma": '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    "cosmetic": '<path d="M9 3h6v4H9zM8 7h8l1 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z"/><path d="M7 13h10"/>',
    "estate": '<path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M3 21h18"/>',
    "factory": '<path d="M3 21V12l5 3v-3l5 3V5h4v16M3 21h18M13 9h4"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
    "compass": '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    "team": '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 11l2 2 4-4"/>',
    "layers": '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    "map": '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    "receipt": '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    "calendar": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    "network": '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 4.5M12 11.5l5.5 4.5"/>',
}
ARROW = icon(I["arrow"], "arrow")

DISCLAIMER = ("MVJC Consultancy &amp; Legals Pvt Ltd is a business consultancy. It is not a law firm and does not "
              "provide legal advice or legal representation. Where a service requires a qualified professional, "
              "such as an advocate, Chartered Accountant or Company Secretary, that work is performed by an "
              "independent professional engaged by the client. Government approvals are at the sole discretion "
              "of the authorities concerned; we do not guarantee approval or timelines. Information on this "
              "website is general and not professional advice.")

def head(title, desc):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0C182B">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@500;600;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
"""

NAV = [("index.html", "Home"), ("services.html", "Services"), ("about.html", "About"), ("about.html#contact", "Contact")]

def header(current):
    cur = ' aria-current="page"'
    links = "".join(
        f'<a href="{h}"{cur if h == current else ""}>{t}</a>' for h, t in NAV)
    arrow = icon(I["arrow"])
    mlinks = "".join(
        f'<a href="{h}"{cur if h == current else ""}>{t}{arrow}</a>' for h, t in NAV)
    return f"""
<header class="site-header">
  <div class="container">
    <a class="brand" href="index.html" aria-label="MVJC Consultancy &amp; Legals, home">
      <img class="logo-light" src="assets/brand/mvjc-logo-header-white.svg" alt="MVJC Consultancy &amp; Legals" width="1386" height="229">
      <img class="logo-dark" src="assets/brand/mvjc-logo-header.svg" alt="" width="1386" height="229">
    </a>
    <nav class="nav" aria-label="Main">{links}</nav>
    <a class="btn btn-primary header-cta" href="about.html#contact">Book a free consultation</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
      <span class="bars"><span></span><span></span></span>
    </button>
  </div>
</header>

<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <nav aria-label="Mobile">{mlinks}</nav>
  <div class="menu-foot">
    <p>Talk to us. No jargon, just a clear first conversation.</p>
    <a class="btn btn-primary btn-block" data-contact="phone" href="about.html#contact">{icon(I["phone"])}Call us</a>
    <a class="btn btn-ghost btn-block" data-contact="whatsapp" href="about.html#contact">{icon(I["wa"])}WhatsApp</a>
  </div>
</div>
"""

def footer():
    return f"""
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div>
        <img class="footer-logo" src="assets/brand/mvjc-logo-white.svg" alt="MVJC Consultancy &amp; Legals — From Business Formation to Business Growth" width="1300" height="340">
        <p>A business setup and compliance consultancy for startups, MSMEs and growing companies. One accountable team for registrations, licences and compliance.</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="index.html#how">How it works</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="services.html#licensing">Sector licensing</a></li>
          <li><a href="services.html#packages">Packages</a></li>
          <li><a href="about.html">About us</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a data-contact="phone" href="about.html#contact"><span data-label>+91 XXXXX XXXXX</span></a></li>
          <li><a data-contact="whatsapp" href="about.html#contact">WhatsApp us</a></li>
          <li><a data-contact="email" href="about.html#contact"><span data-label>hello@yourdomain.com</span></a></li>
          <li><span data-contact="address"><span data-label>Office address — to be announced</span></span></li>
        </ul>
      </div>
    </div>
    <div class="disclaimer"><strong>Disclaimer</strong>{DISCLAIMER}</div>
    <div class="footer-bottom">
      <span>&copy; <span data-year>2026</span> MVJC Consultancy &amp; Legals Pvt Ltd</span>
      <span>From Business Formation to Business Growth</span>
    </div>
  </div>
</footer>

<nav class="action-bar" aria-label="Quick contact">
  <a data-contact="phone" href="about.html#contact">{icon(I["phone"])}Call</a>
  <a class="wa" data-contact="whatsapp" href="about.html#contact">{icon(I["wa"])}WhatsApp</a>
  <a class="primary" href="about.html#contact">Enquire</a>
</nav>
<a class="wa-float" data-contact="whatsapp" href="about.html#contact" aria-label="Chat on WhatsApp">{icon(I["wa"])}</a>

<script src="assets/js/main.js" defer></script>
</body>
</html>
"""

def contact_list():
    return f"""
<div class="contact-list">
  <a data-contact="phone" href="#contact"><span class="ic">{icon(I["phone"])}</span><span><small>Call</small><span data-label>+91 XXXXX XXXXX</span></span></a>
  <a data-contact="whatsapp" href="#contact"><span class="ic">{icon(I["wa"])}</span><span><small>WhatsApp</small><span data-label>+91 XXXXX XXXXX</span></span></a>
  <a data-contact="email" href="#contact"><span class="ic">{icon(I["mail"])}</span><span><small>Email</small><span data-label>hello@yourdomain.com</span></span></a>
  <div data-contact="address"><span class="ic">{icon(I["pin"])}</span><span><small>Office</small><span data-label>Office address — to be announced</span></span></div>
</div>"""

def form(fid):
    return f"""
<div class="form-card" data-reveal>
  <form data-enquiry novalidate aria-labelledby="{fid}-title">
    <h3 id="{fid}-title">Book a free consultation</h3>
    <p>Share a few details. We'll call you back and explain what your business needs.</p>
    <div class="form-grid">
      <div class="field full">
        <label for="{fid}-name">Your name</label>
        <input id="{fid}-name" name="name" type="text" autocomplete="name" required>
        <span class="err">Please enter your name.</span>
      </div>
      <div class="field">
        <label for="{fid}-phone">Phone</label>
        <input id="{fid}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number" required>
        <span class="err">Please enter a valid 10-digit mobile number.</span>
      </div>
      <div class="field">
        <label for="{fid}-email">Email <span class="opt">(optional)</span></label>
        <input id="{fid}-email" name="email" type="email" inputmode="email" autocomplete="email">
        <span class="err">Please check the email address.</span>
      </div>
      <div class="field">
        <label for="{fid}-city">City</label>
        <input id="{fid}-city" name="city" type="text" autocomplete="address-level2" required>
        <span class="err">Please enter your city.</span>
      </div>
      <div class="field">
        <label for="{fid}-type">Business type</label>
        <select id="{fid}-type" name="business_type" required>
          <option value="">Select one</option>
          <option>First-time entrepreneur</option>
          <option>Startup</option>
          <option>MSME / SME</option>
          <option>Mid-size or large company</option>
          <option>Regulated-sector business</option>
          <option>Institution (trust, society)</option>
        </select>
        <span class="err">Please choose a business type.</span>
      </div>
      <div class="field full">
        <label for="{fid}-need">What do you need help with?</label>
        <select id="{fid}-need" name="need" required>
          <option value="">Select one</option>
          <option value="setup">Business setup &amp; registrations</option>
          <option value="licensing">Sector licensing</option>
          <option value="compliance">Compliance management</option>
          <option value="advisory">Business advisory</option>
          <option value="documentation">Business documentation support</option>
          <option value="startup-pack">Startup Launch Pack</option>
          <option value="sector-pack">Sector Licence Pack</option>
          <option value="compliance-care">Compliance Care (Basic / Growth / Corporate)</option>
          <option value="not-sure">Not sure yet. Help me map it</option>
        </select>
        <span class="err">Please choose what you need.</span>
      </div>
      <label class="consent full">
        <input name="consent" type="checkbox" value="yes" required>
        <span>I agree that MVJC Consultancy &amp; Legals may use these details only to contact me about this enquiry.</span>
      </label>
      <p class="form-privacy full">Please don't share PAN, Aadhaar or any documents through this form. We'll ask for documents securely, only if needed.</p>
      <div class="full"><button class="btn btn-primary btn-block" type="submit">Send enquiry {ARROW}</button></div>
    </div>
  </form>
  <div class="form-success" role="status">
    {icon(I["ok"])}
    <h3>Thank you. We've received your enquiry.</h3>
    <p>A member of our team will call you soon to understand your business and its needs.</p>
  </div>
</div>"""

HERO_IMG = '<div class="hero-media" data-parallax="0.12"><img src="assets/img/bookshelf.svg" alt="" width="1600" height="1200"></div>'

# ======================================================================
# HOME
# ======================================================================
serve = [
    ("First-time entrepreneurs", "Which structure to choose, company formation, GST, bank-ready documents, first licences"),
    ("Startups", "Incorporation, Startup India recognition, trademark filing, founder documentation, compliance calendar, business plan and pitch readiness"),
    ("MSMEs and SMEs", "Udyam, sector licences, renewals, annual compliance, project reports for bank loans"),
    ("Mid-size and large companies", "Multi-location licence management, compliance tracking, expansion support"),
    ("Regulated-sector businesses", "Food, hotels, pharma, cosmetics, healthcare, real estate, manufacturing, import-export"),
    ("Institutions", "Trust/society registration, feasibility studies, project and tender documentation"),
]
steps = [
    ("Talk to us", "Call, message or fill in the form. A member of our team responds quickly and understands your business idea or need.", "A clear first conversation, with no jargon"),
    ("We map your requirements", "Your Relationship Manager studies your business, location, sector and scale, and maps every registration and licence you will need, including the ones you didn't know about.", "A complete requirement map, a timeline and a transparent cost estimate"),
    ("Clear proposal, simple onboarding", "We share a written proposal with scope, timeline and fees. Government fees are shown separately. Once agreed, you get a dedicated Relationship Manager.", "No hidden charges; one point of contact"),
    ("We handle the paperwork and follow-up", "Our team collects and checks documents, prepares applications, coordinates any professional certification needed, files with the departments, and follows up until approval.", "Less running around, fewer mistakes, weekly updates"),
    ("Support after delivery", "We hand over every certificate with its validity and conditions, then set up a compliance calendar with reminders for renewals and filings. Retainer clients get regular check-ins.", "Peace of mind: no missed deadlines, no penalties from oversight"),
]
services_cards = [
    ("setup", "Business Setup &amp; Registrations", "Start your business the right way, from day one.",
     ["Private Limited, OPC, LLP, partnership and proprietorship setup", "GST and MSME / Udyam registration", "IEC, Startup India (DPIIT) and trademark filing support"]),
    ("licensing", "Sector Licensing", "Specialist teams for the sectors where licences are hardest.",
     ["Food &amp; restaurants, hotels &amp; hospitality", "Pharma, healthcare &amp; cosmetics", "Real estate, manufacturing, import-export"]),
    ("compliance", "Compliance Management", "Stay compliant without tracking every deadline yourself.",
     ["Annual company / LLP compliance coordination", "Personalised compliance calendar with reminders", "Licence renewals and amendments"]),
    ("advisory", "Business Advisory", "Plan, fund and grow with clarity.",
     ["Business plans and business model design", "Project reports and DPRs for bank loans and subsidies", "Feasibility studies and market research"]),
    ("documentation", "Business Documentation Support", "Get your documents organised and done right.",
     ["Documentation checklists and coordination", "Stamping and registration logistics", "Introductions to independent professionals"]),
]
sectors = [
    ("food", "Food &amp; restaurants", "FSSAI registration and licence, health/trade licence, fire NOC and related approvals"),
    ("hotel", "Hotels &amp; hospitality", "Licences and approvals for hotels, lodging and hospitality units"),
    ("pharma", "Pharma &amp; healthcare", "Drug licence (retail/wholesale) and healthcare-establishment approvals"),
    ("cosmetic", "Cosmetics brands", "Cosmetic manufacturing and import registrations, packaging-law registration"),
    ("estate", "Real estate", "RERA registration support"),
    ("factory", "Manufacturing", "Factory licence, pollution consents, BIS and other product approvals"),
    ("globe", "Import-export", "IEC, RCMC and related registrations"),
]
why = [
    ("team", "One accountable team", "One Relationship Manager for everything: setup, licences and compliance."),
    ("layers", "Sector specialists", "Dedicated desks for food, hospitality, pharma, cosmetics, real estate, manufacturing and import-export."),
    ("map", "Complete requirement mapping", "We tell you every licence your business needs before you start, not after a penalty."),
    ("receipt", "Transparent fees", "Written proposals. Government fees shown separately. No hidden charges."),
    ("calendar", "Support after service", "Compliance calendars and renewal reminders keep you compliant year after year."),
    ("network", "Qualified professional network", "Where a task legally needs a qualified professional (for example a CA or CS certification), it is done by one."),
]

home = head("MVJC Consultancy & Legals | Business Setup, Licensing & Compliance",
            "Registrations, licences and compliance, handled by one accountable team. Business setup and sector licensing for startups, MSMEs and growing companies.")
home += header("index.html")
home += f"""
<main id="main">
  <section class="hero on-dark" aria-labelledby="hero-title">
    {HERO_IMG}
    <div class="container">
      <div class="hero-content">
        <span class="eyebrow" data-reveal>Business setup &amp; compliance consultancy</span>
        <h1 id="hero-title" data-reveal>From Business Formation to <span class="accent">Business Growth</span></h1>
        <p class="lead" data-reveal>Registrations, licences and compliance, handled by one accountable team.</p>
        <div class="btn-row" data-reveal>
          <a class="btn btn-primary" href="#enquire">Book a free consultation {ARROW}</a>
          <a class="btn btn-ghost" href="#how">See how it works</a>
        </div>
        <ul class="hero-points" data-reveal>
          <li>One Relationship Manager</li>
          <li>Government fees shown separately</li>
          <li>Support after delivery</li>
        </ul>
      </div>
    </div>
    <span class="scroll-cue" aria-hidden="true"></span>
  </section>

  <section class="section" aria-labelledby="who-title">
    <div class="container split">
      <div class="sticky">
        <span class="eyebrow" data-reveal>Who we are</span>
        <h2 id="who-title" data-reveal>One accountable team, from the first registration to long-term growth.</h2>
        <p class="lead" data-reveal>MVJC helps entrepreneurs and companies set up, license and run their business compliantly, with one accountable team and support that continues after the work is done.</p>
        <a class="text-link" href="about.html" data-reveal>About MVJC {icon(I["arrow"])}</a>
      </div>
      <div>
        <h3 class="muted" style="font-family:var(--font-display);font-size:.78rem;letter-spacing:.18em;text-transform:uppercase;margin-bottom:8px" data-reveal>Who we serve</h3>
        <ul class="serve-list" data-reveal-group>
          {"".join(f'<li data-reveal><h3>{t}</h3><p>{d}</p></li>' for t, d in serve)}
        </ul>
      </div>
    </div>
  </section>

  <section class="section paper" id="how" aria-labelledby="how-title">
    <div class="container split">
      <div class="sticky">
        <span class="eyebrow" data-reveal>How it works</span>
        <h2 id="how-title" data-reveal>Five clear steps. Less running around.</h2>
        <p class="lead" data-reveal>Here's what happens after you talk to us, from the first call to the support that follows delivery.</p>
        <a class="btn btn-outline" href="#enquire" data-reveal>Start now {ARROW}</a>
      </div>
      <ol class="steps" style="list-style:none;margin:0;padding:0">
        {"".join(f'<li class="step" data-reveal><span class="step-num">0{i+1}</span><h3>{t}</h3><p>{d}</p><span class="gets"><b>You get</b>{g}</span></li>' for i, (t, d, g) in enumerate(steps))}
      </ol>
    </div>
  </section>

  <section class="section" aria-labelledby="services-title">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" data-reveal>Services</span>
        <h2 id="services-title" data-reveal>Everything your business needs to start right and stay compliant.</h2>
      </div>
      <div class="cards three" data-reveal-group>
        {"".join(f'''<a class="card" href="services.html#{k}" data-reveal><span class="num">0{i+1}</span><h3>{t}</h3><p>{tag}</p><ul>{"".join(f"<li>{x}</li>" for x in items)}</ul><span class="text-link">View details {icon(I["arrow"])}</span></a>''' for i, (k, t, tag, items) in enumerate(services_cards))}
        <a class="card" href="services.html#packages" data-reveal style="background:var(--navy-800);border-color:var(--navy-800);color:#C5CED9">
          <span class="num" style="color:var(--teal-300)">Packages</span>
          <h3 style="color:#fff">Ready-made packs</h3>
          <p style="color:#C5CED9">Startup Launch Pack, Sector Licence Packs like "Restaurant Ready", and Compliance Care: Basic, Growth and Corporate.</p>
          <span class="text-link" style="color:var(--teal-300)">See packages {icon(I["arrow"])}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section dark on-dark" aria-labelledby="sectors-title">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" data-reveal>Sector desks</span>
        <h2 id="sectors-title" data-reveal>Specialist teams for the sectors where licences are hardest.</h2>
        <p class="lead" data-reveal>We tell you every licence your business needs before you start, not after a penalty.</p>
      </div>
      <div class="sector-rail" data-reveal-group>
        {"".join(f'<div class="sector" data-reveal>{icon(I[ic])}<h3>{t}</h3><p>{d}</p></div>' for ic, t, d in sectors)}
        <a class="sector" href="#enquire" data-reveal>{icon(I["compass"])}<h3>Not sure what you need?</h3><p>Get your full licence map from MVJC. <span style="color:var(--teal-300)">Ask us &rarr;</span></p></a>
      </div>
      <p class="rail-hint" aria-hidden="true">Swipe to see all sectors {icon(I["arrow"])}</p>
      <p class="note">Requirements vary by state and city.</p>
    </div>
  </section>

  <section class="section" aria-labelledby="why-title">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" data-reveal>Why MVJC</span>
        <h2 id="why-title" data-reveal>What makes us different.</h2>
      </div>
      <div class="why-grid" data-reveal-group>
        {"".join(f'<div class="why-item" data-reveal>{icon(I[ic])}<div><h3>{t}</h3><p>{d}</p></div></div>' for ic, t, d in why)}
      </div>
    </div>
  </section>

  <section class="section paper" id="enquire" aria-labelledby="enquire-title">
    <div class="container split even">
      <div>
        <span class="eyebrow" data-reveal>Book a free consultation</span>
        <h2 id="enquire-title" data-reveal>Tell us about your business.</h2>
        <p class="lead" data-reveal>We'll map every registration and licence your business needs, with a timeline and a transparent cost estimate.</p>
        <div data-reveal>{contact_list()}</div>
      </div>
      {form("home")}
    </div>
  </section>
</main>
"""
home += footer()

# ======================================================================
# SERVICES
# ======================================================================
groups = [
    ("setup", "Business Setup &amp; Registrations", "Start your business the right way, from day one.", [
        ("Company and firm setup", "Private Limited, OPC, LLP, partnership and proprietorship setup"),
        ("GST registration", ""),
        ("MSME / Udyam registration", ""),
        ("Local registrations", "Shop &amp; Establishment registration, trade licence, Professional Tax"),
        ("Import Export Code (IEC)", ""),
        ("Startup India (DPIIT) recognition support", ""),
        ("Trademark filing support", ""),
    ], None),
    ("licensing", "Sector Licensing", "Specialist teams for the sectors where licences are hardest.",
     [(t, d) for _, t, d in sectors], "Requirements vary by state and city."),
    ("compliance", "Compliance Management", "Stay compliant without tracking every deadline yourself.", [
        ("Annual company / LLP compliance coordination", ""),
        ("Personalised compliance calendar with reminders", ""),
        ("Licence renewals and amendments", ""),
        ("PF / ESI registration support", ""),
        ("Data-protection (DPDP) readiness support", ""),
        ("Annual compliance health check", ""),
    ], None),
    ("advisory", "Business Advisory", "Plan, fund and grow with clarity.", [
        ("Business plans and business model design", ""),
        ("Project reports and DPRs for bank loans and subsidies", ""),
        ("Feasibility studies and market research", ""),
        ("Startup advisory", "Structuring, funding readiness, government scheme mapping"),
        ("Operational consulting and SOP design", ""),
    ], None),
    ("documentation", "Business Documentation Support", "Get your documents organised and done right.", [
        ("Documentation checklists and coordination", "For the agreements your business needs"),
        ("Stamping and registration logistics", ""),
        ("Introductions to independent professionals", "Where a matter needs an advocate, we can introduce you to independent professionals of your choice, who are engaged and paid by you directly."),
    ], "MVJC is a business consultancy, not a law firm, and does not provide legal advice or legal representation."),
]

def group_html(i, g):
    k, t, tag, items, note = g
    bg = " paper" if i % 2 else ""
    lis = "".join(
        f'<li data-reveal><b>{a}</b>{f"<span>{b}</span>" if b else ""}</li>' for a, b in items)
    n = f'<p class="note">{note}</p>' if note else ""
    return f"""
  <section class="section{bg}" id="{k}" aria-labelledby="{k}-title">
    <div class="container service-block">
      <div>
        <div class="sticky">
          <span class="num-lg" data-reveal>0{i+1} / 05</span>
          <h2 id="{k}-title" data-reveal>{t}</h2>
          <p class="tag" data-reveal>{tag}</p>
          <a class="btn btn-outline" href="about.html?interest={k}#contact" data-reveal>Get a requirement map {ARROW}</a>
        </div>
      </div>
      <div>
        <ul class="check-list" data-reveal-group>{lis}</ul>
        {n}
      </div>
    </div>
  </section>"""

services = head("Services | MVJC Consultancy & Legals",
                "Business setup and registrations, sector licensing, compliance management, business advisory and documentation support, from one accountable team.")
services += header("services.html")
services += f"""
<main id="main">
  <section class="page-hero on-dark" aria-labelledby="page-title">
    {HERO_IMG}
    <div class="container">
      <span class="eyebrow" data-reveal>Services</span>
      <h1 id="page-title" data-reveal>Registrations, licences and compliance, handled end to end.</h1>
      <p class="lead" data-reveal>Business setup and sector licensing for startups, MSMEs and growing companies, with written proposals, government fees shown separately, and support after delivery.</p>
      <nav class="jump" aria-label="Jump to a service" data-reveal>
        <a href="#setup">Business setup</a>
        <a href="#licensing">Sector licensing</a>
        <a href="#compliance">Compliance</a>
        <a href="#advisory">Advisory</a>
        <a href="#documentation">Documentation</a>
        <a href="#packages">Packages</a>
      </nav>
    </div>
  </section>
  {"".join(group_html(i, g) for i, g in enumerate(groups))}

  <section class="section paper" id="packages" aria-labelledby="packages-title">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" data-reveal>Packages</span>
        <h2 id="packages-title" data-reveal>Packs that cover everything, so nothing falls through the cracks.</h2>
        <p class="lead" data-reveal>Written proposals. Government fees shown separately. No hidden charges.</p>
      </div>
      <div class="packages" data-reveal-group>
        <div class="package" data-reveal>
          <span class="price">Price on request</span>
          <h3>Startup Launch Pack</h3>
          <p>Everything a new startup needs to get registered and running.</p>
          <a class="btn btn-outline btn-block" href="about.html?interest=startup-pack#contact">Request a quote</a>
        </div>
        <div class="package" data-reveal>
          <span class="price">Price on request</span>
          <h3>Sector Licence Pack</h3>
          <p>All licences for your sector and location.</p>
          <ul class="tiers light"><li>Restaurant Ready</li><li>Pharma Retail Ready</li><li>Cosmetic Brand Ready</li></ul>
          <a class="btn btn-outline btn-block" href="about.html?interest=sector-pack#contact">Request a quote</a>
        </div>
        <div class="package featured" data-reveal>
          <span class="price">Price on request</span>
          <h3>Compliance Care</h3>
          <p>Year-round compliance tracking, reminders and renewals.</p>
          <ul class="tiers"><li>Basic</li><li>Growth</li><li>Corporate</li></ul>
          <a class="btn btn-primary btn-block" href="about.html?interest=compliance-care#contact">Request a quote</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band on-dark" data-reveal>
        <span class="eyebrow">Not sure where to start?</span>
        <h2>Talk to us before you register.</h2>
        <p>We'll map every registration and licence your business needs, including the ones you didn't know about.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="about.html#contact">Book a free consultation {ARROW}</a>
          <a class="btn btn-ghost" data-contact="whatsapp" href="about.html#contact">{icon(I["wa"])}WhatsApp us</a>
        </div>
      </div>
    </div>
  </section>
</main>
"""
services += footer()

# ======================================================================
# ABOUT & CONTACT
# ======================================================================
mission = [
    "Make starting and running a business simple.",
    "Give every client one accountable team for setup, licences and compliance.",
    "Build deep expertise in the sectors where licences are hardest.",
    "Stay with clients after delivery through continuous compliance support.",
    "Build a network that connects businesses with the right expertise and growth opportunities.",
]
values = [
    ("Trustworthy", "Written proposals with scope, timeline and fees. Government fees shown separately."),
    ("Organised", "Every licence mapped up front, documents checked carefully, and regular status updates."),
    ("Approachable", "Clear and simple, with no jargon. One Relationship Manager is your single point of contact."),
    ("Expert", "Dedicated desks for food, hospitality, pharma, cosmetics, real estate, manufacturing and import-export."),
]
faq = [
    ("Do you guarantee approval or timelines?",
     "No. Government approvals are at the sole discretion of the authorities concerned. What we do is prepare and file your application carefully, follow up with the department until approval, and keep you updated at every step."),
    ("Are government fees included in your fee?",
     "Government fees are shown separately in our written proposal, so you can see exactly what is our fee and what goes to the department. No hidden charges."),
    ("Do you provide legal advice?",
     "No. MVJC is a business consultancy, not a law firm. Where a matter needs an advocate, we can introduce you to independent professionals of your choice, who are engaged and paid by you directly."),
    ("Which licences does my business need?",
     "It depends on your business activity, location, scale and sector. Requirements vary by state and city. Share a few details and we'll map every registration and licence you need, including the ones you may not know about."),
    ("What happens after my licence is issued?",
     "We hand over every certificate with its validity and conditions, then set up a compliance calendar with reminders for renewals and filings. Compliance Care clients get regular check-ins."),
]

about = head("About & Contact | MVJC Consultancy & Legals",
             "MVJC is a business setup and compliance consultancy for startups, MSMEs and growing companies. Talk to us for a free consultation.")
about += header("about.html")
about += f"""
<main id="main">
  <section class="page-hero on-dark" aria-labelledby="page-title">
    {HERO_IMG}
    <div class="container">
      <span class="eyebrow" data-reveal>About MVJC</span>
      <h1 id="page-title" data-reveal>Making it simple to start and run a business.</h1>
      <p class="lead" data-reveal>MVJC Consultancy &amp; Legals is a business setup and compliance consultancy for startups, MSMEs and growing companies. We handle company formation, registrations, sector licences, compliance calendars and business advisory under one roof. We work with a network of qualified professionals, have specialist teams for regulated sectors, and stay with our clients after delivery, so nothing falls through the cracks.</p>
    </div>
  </section>

  <section class="section" aria-labelledby="vision-title">
    <div class="container split">
      <div class="sticky">
        <span class="eyebrow" data-reveal>Vision</span>
        <h2 id="vision-title" class="vision" data-reveal>To be the trusted partner that supports businesses through their whole lifecycle, from formation to growth.</h2>
      </div>
      <div>
        <span class="eyebrow" data-reveal>Mission</span>
        <ul class="mission-list" data-reveal-group>
          {"".join(f'<li data-reveal><span>{m}</span></li>' for m in mission)}
        </ul>
      </div>
    </div>
  </section>

  <section class="section paper" aria-labelledby="values-title">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow" data-reveal>How we work</span>
        <h2 id="values-title" data-reveal>Trustworthy. Organised. Approachable. Expert.</h2>
      </div>
      <div class="values" data-reveal-group>
        {"".join(f'<div class="value" data-reveal><h3>{t}</h3><p>{d}</p></div>' for t, d in values)}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="pro-title">
    <div class="container split">
      <div>
        <span class="eyebrow" data-reveal>Our professional network</span>
        <h2 id="pro-title" data-reveal>The right professional for every task.</h2>
      </div>
      <div>
        <p class="lead" data-reveal>Where a task legally needs a qualified professional (for example a CA or CS certification), it is done by one.</p>
        <p data-reveal>MVJC is a business consultancy, not a law firm. Where a matter needs an advocate, we can introduce you to independent professionals of your choice, who are engaged and paid by you directly.</p>
      </div>
    </div>
  </section>

  <section class="section dark on-dark" aria-labelledby="after-title">
    <div class="container split">
      <div>
        <span class="eyebrow" data-reveal>Support after delivery</span>
        <h2 id="after-title" data-reveal>Most consultants disappear after the certificate. We don't.</h2>
      </div>
      <div>
        <p class="lead" data-reveal>We hand over every certificate with its validity and conditions, then set up a compliance calendar with reminders for renewals and filings. Retainer clients get regular check-ins.</p>
        <a class="btn btn-ghost" href="services.html#packages" data-reveal>Explore Compliance Care {ARROW}</a>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="faq-title">
    <div class="container split">
      <div class="sticky">
        <span class="eyebrow" data-reveal>Questions</span>
        <h2 id="faq-title" data-reveal>Good to know.</h2>
      </div>
      <div class="faq" data-reveal>
        {"".join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in faq)}
      </div>
    </div>
  </section>

  <section class="section paper" id="contact" aria-labelledby="contact-title">
    <div class="container split even">
      <div>
        <span class="eyebrow" data-reveal>Contact</span>
        <h2 id="contact-title" data-reveal>Talk to us.</h2>
        <p class="lead" data-reveal>Call, message or fill in the form. We'll understand your business idea or need and explain what comes next.</p>
        <div data-reveal>{contact_list()}</div>
        <div class="map-placeholder" data-reveal>The office map will appear here once the address is confirmed.</div>
      </div>
      {form("contact")}
    </div>
  </section>
</main>
"""
about += footer()

for name, html in (("index.html", home), ("services.html", services), ("about.html", about)):
    with open(os.path.join(OUT, name), "w") as fh:
        fh.write(html)
    print("wrote", name, len(html) // 1024, "KB")
