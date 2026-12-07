/* ================================================================
   CONTACT DETAILS — fill these in when the founder confirms them.
   Until then, the call / WhatsApp / email links scroll to the form.
   phone & whatsapp: digits with country code, e.g. "919800000000"
   ================================================================ */
const CONTACT = {
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
};

(function () {
  document.documentElement.classList.remove("no-js");

  /* ---- Contact links ---- */
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const kind = el.dataset.contact;
    const value = CONTACT[kind];
    if (!value) return;
    const isLabel = el.closest(".contact__list");
    if (kind === "phone") {
      el.href = "tel:+" + value;
      if (isLabel) el.textContent = "+" + value;
    } else if (kind === "whatsapp") {
      el.href = "https://wa.me/" + value;
      el.target = "_blank";
      el.rel = "noopener";
      if (isLabel) el.textContent = "+" + value;
    } else if (kind === "email") {
      el.href = "mailto:" + value;
      if (isLabel) el.textContent = value;
    } else if (kind === "address") {
      el.textContent = value;
    }
  });

  /* ---- Year ---- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- Sticky nav border + mobile menu ---- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---- Active nav link by section ---- */
  const navMap = new Map();
  links.querySelectorAll('a[href^="#"]').forEach((a) => navMap.set(a.getAttribute("href").slice(1), a));
  const sections = ["about", "services", "industries", "how-it-works", "packages", "contact"]
    .map((id) => document.getElementById(id)).filter(Boolean);
  const setActive = () => {
    let current = "top";
    const line = window.innerHeight * 0.35;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < line) current = s.id; });
    navMap.forEach((a, id) => a.classList.toggle("is-active", id === current));
  };
  setActive();
  window.addEventListener("scroll", setActive, { passive: true });

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });

  /* ---- Statement: words fill in as you scroll ---- */
  const st = document.getElementById("statement");
  if (st) {
    const words = st.textContent.trim().split(/\s+/);
    st.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
    const spans = st.querySelectorAll(".w");
    const fill = () => {
      const r = st.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(progress * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    fill();
    window.addEventListener("scroll", fill, { passive: true });
  }

  /* ---- Enquiry form (front-end only; connect to a backend before launch) ---- */
  const form = document.getElementById("enquiryForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((input) => {
      const wrap = input.closest(".field, .consent");
      const valid = input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
      wrap.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      status.className = "form__status err";
      status.textContent = "Please fill in the highlighted fields and accept the consent box.";
      return;
    }
    status.className = "form__status ok";
    status.textContent = "Thank you. Our team will get back to you shortly.";
    form.reset();
  });
  form.addEventListener("input", (e) => {
    const wrap = e.target.closest(".field, .consent");
    if (wrap) wrap.classList.remove("is-invalid");
  });
})();
