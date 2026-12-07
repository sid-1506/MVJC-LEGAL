/* MVJC Consultancy & Legals — site script (no dependencies) */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     CONTACT DETAILS — still pending from the founder (brief, section 7).
     Change them here once; every page picks them up.
     ------------------------------------------------------------------ */
  var CONFIG = {
    phone: "+910000000000",           // tel: link, digits only with country code
    phoneDisplay: "+91 XXXXX XXXXX",
    whatsapp: "910000000000",         // wa.me number, digits only
    whatsappText: "Hello MVJC, I would like to know what registrations and licences my business needs.",
    email: "hello@yourdomain.com",
    address: "Office address — to be announced",
    formEndpoint: ""                   // e.g. a Formspree / backend URL. Empty = show a thank-you only.
  };

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- contact links ---------- */
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var kind = el.getAttribute("data-contact");
    var label = el.querySelector("[data-label]");
    if (kind === "phone") {
      el.setAttribute("href", "tel:" + CONFIG.phone);
      if (label) label.textContent = CONFIG.phoneDisplay;
    } else if (kind === "whatsapp") {
      el.setAttribute("href", "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.whatsappText));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
      if (label) label.textContent = CONFIG.phoneDisplay;
    } else if (kind === "email") {
      el.setAttribute("href", "mailto:" + CONFIG.email);
      if (label) label.textContent = CONFIG.email;
    } else if (kind === "address" && label) {
      label.textContent = CONFIG.address;
    }
  });

  /* ---------- header state ---------- */
  var header = document.querySelector(".site-header");
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    header.classList.toggle("menu-is-open", open);
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && menu.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
    group.querySelectorAll("[data-reveal]").forEach(function (el, i) {
      el.style.setProperty("--d", Math.min(i * 0.08, 0.48) + "s");
    });
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- hero parallax + steps progress (one rAF loop) ---------- */
  var parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var steps = document.querySelector(".steps");
  var stepItems = steps ? Array.prototype.slice.call(steps.querySelectorAll(".step")) : [];
  var ticking = false;

  function update() {
    ticking = false;
    var vh = window.innerHeight;

    if (!reduceMotion) {
      parallax.forEach(function (el) {
        var host = el.parentElement.getBoundingClientRect();
        if (host.bottom < 0 || host.top > vh) return;
        var factor = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        el.style.transform = "translate3d(0," + (-host.top * factor).toFixed(1) + "px,0)";
      });
    }

    if (steps) {
      var r = steps.getBoundingClientRect();
      var mark = vh * 0.6; // the line fills as the steps pass 60% of the viewport
      var p = (mark - r.top) / r.height;
      p = Math.max(0, Math.min(1, p));
      steps.style.setProperty("--progress", p.toFixed(3));
      stepItems.forEach(function (s) {
        s.classList.toggle("is-active", s.getBoundingClientRect().top < mark);
      });
    }
  }
  function requestUpdate() {
    onScrollHeader();
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  requestUpdate();

  /* ---------- enquiry form ---------- */
  document.querySelectorAll("form[data-enquiry]").forEach(function (form) {
    var card = form.closest(".form-card");

    // pre-select the need from ?interest=... (links from service and package cards)
    var params = new URLSearchParams(window.location.search);
    var interest = params.get("interest");
    var needSel = form.querySelector("[name=need]");
    if (interest && needSel) {
      Array.prototype.forEach.call(needSel.options, function (o) {
        if (o.value === interest) needSel.value = interest;
      });
    }

    function setError(field, on) {
      var wrap = field.closest(".field, .consent");
      if (wrap) wrap.classList.toggle("has-error", on);
      field.setAttribute("aria-invalid", on ? "true" : "false");
    }

    function validate() {
      var ok = true;
      var name = form.elements.name;
      var phone = form.elements.phone;
      var email = form.elements.email;
      var city = form.elements.city;
      var type = form.elements.business_type;
      var consent = form.elements.consent;

      var digits = (phone.value || "").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
      var checks = [
        [name, name.value.trim().length >= 2],
        [phone, /^[6-9]\d{9}$/.test(digits)],
        [email, email.value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())],
        [city, city.value.trim().length >= 2],
        [type, type.value !== ""],
        [needSel, needSel.value !== ""],
        [consent, consent.checked]
      ];
      var firstBad = null;
      checks.forEach(function (c) {
        setError(c[0], !c[1]);
        if (!c[1]) { ok = false; if (!firstBad) firstBad = c[0]; }
      });
      if (firstBad) firstBad.focus();
      return ok;
    }

    form.addEventListener("input", function (e) {
      var wrap = e.target.closest(".has-error");
      if (wrap) { wrap.classList.remove("has-error"); e.target.setAttribute("aria-invalid", "false"); }
    });
    form.addEventListener("change", function (e) {
      var wrap = e.target.closest(".has-error");
      if (wrap) wrap.classList.remove("has-error");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var btn = form.querySelector("[type=submit]");
      btn.disabled = true;

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });

      var done = function () {
        card.classList.add("is-sent");
        var msg = card.querySelector(".form-success");
        if (msg) { msg.setAttribute("tabindex", "-1"); msg.focus(); }
      };

      if (CONFIG.formEndpoint) {
        fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        }).then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          done();
        }).catch(function () {
          btn.disabled = false;
          alert("Sorry, the form could not be sent. Please call or WhatsApp us instead.");
        });
      } else {
        done();
      }
    });
  });

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  doc.classList.add("is-ready");
})();
