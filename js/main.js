/* Renders the portfolio from window.PORTFOLIO (js/content.js).
   You shouldn't need to edit this file to change the site's text. */
(function () {
  "use strict";

  var P = window.PORTFOLIO;
  if (!P) return;

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    trendDown: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    trendUp: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    sparkle: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3Z"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.sparkle) + "</svg>";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- dates ----------
  function ym(s) {
    if (!s || s === "present") {
      var d = new Date();
      return { y: d.getFullYear(), m: d.getMonth() + 1 };
    }
    var p = s.split("-");
    return { y: +p[0], m: +p[1] };
  }
  // Inclusive month count, matching how LinkedIn reports durations.
  function months(start, end) {
    var a = ym(start), b = ym(end);
    return (b.y - a.y) * 12 + (b.m - a.m) + 1;
  }
  function fmtDate(s) {
    if (!s || s === "present") return "Present";
    var d = ym(s);
    return MONTHS[d.m - 1] + " " + d.y;
  }
  function fmtDuration(n) {
    var y = Math.floor(n / 12), m = n % 12, out = [];
    if (y) out.push(y + (y === 1 ? " yr" : " yrs"));
    if (m) out.push(m + (m === 1 ? " mo" : " mos"));
    return out.join(" ") || "1 mo";
  }
  function yearsOfExperience() {
    return Math.floor(months(P.careerStart, "present") / 12);
  }

  function sectionHead(id, eyebrow, title, intro) {
    return (
      '<div class="section-head reveal">' +
      '<p class="eyebrow">' + esc(eyebrow) + "</p>" +
      '<h2 class="section-title" id="' + id + '-title">' + title + "</h2>" +
      (intro ? '<p class="section-intro">' + esc(intro) + "</p>" : "") +
      "</div>"
    );
  }

  function avatar(cls) {
    var initials = '<span class="avatar-initials">' + esc(P.initials) + "</span>";
    if (!P.photo) return '<div class="avatar ' + cls + '">' + initials + "</div>";
    return (
      '<div class="avatar ' + cls + '">' + initials +
      '<img src="' + esc(P.photo) + '" alt="Portrait of ' + esc(P.name) + '" width="400" height="400" ' +
      'onload="this.parentNode.classList.add(\'has-photo\')" onerror="this.remove()">' +
      "</div>"
    );
  }

  var current = P.experience.filter(function (e) { return e.end === "present"; })[0];
  var years = yearsOfExperience();

  // ---------- hero ----------
  function renderHero() {
    var c = P.contact;
    var chipIcons = ["trendDown", "trendUp"];
    document.getElementById("hero").innerHTML =
      '<div class="hero-bg" aria-hidden="true"></div>' +
      '<div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow reveal"><span class="pulse" aria-hidden="true"></span>' + esc(P.hero.greeting) + "</p>" +
          '<h1 class="hero-title reveal">' + P.hero.headline + "</h1>" +
          '<p class="hero-intro reveal">' + esc(P.hero.intro) + "</p>" +
          '<div class="hero-ctas reveal">' +
            '<a class="btn btn-primary" href="#contact">Let’s connect ' + icon("arrow") + "</a>" +
            '<a class="btn btn-ghost" href="#experience">View experience</a>' +
            (P.resume ? '<a class="btn btn-ghost" href="' + esc(P.resume) + '" download>' + icon("download") + " Résumé</a>" : "") +
          "</div>" +
          '<ul class="hero-meta reveal">' +
            "<li>" + icon("pin") + esc(P.location.split(",")[0]) + ", India</li>" +
            "<li>" + icon("clock") + years + "+ years experience</li>" +
            '<li><a href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + icon("linkedin") + "LinkedIn</a></li>" +
          "</ul>" +
        "</div>" +
        '<div class="hero-visual reveal">' +
          '<div class="card-wrap">' +
          '<div class="profile-card">' +
            avatar("avatar-lg") +
            '<p class="pc-name">' + esc(P.name) + "</p>" +
            '<p class="pc-role">' + esc(P.role) + (current ? ' <span class="pc-at">at ' + esc(current.company) + "</span>" : "") + "</p>" +
            '<ul class="pc-tags">' + P.hero.focus.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
          "</div>" +
          P.hero.chips.slice(0, 2).map(function (ch, i) {
            return '<div class="float-chip chip-' + (i + 1) + '">' + icon(chipIcons[i] || "sparkle") + esc(ch) + "</div>";
          }).join("") +
          "</div>" +
        "</div>" +
      "</div>";
  }

  // ---------- stats ----------
  function renderStats() {
    document.getElementById("stats").innerHTML =
      '<div class="container"><dl class="stats">' +
      P.stats.map(function (s) {
        var v = s.value === "auto:years" ? years + "+" : s.value;
        return '<div class="stat reveal"><dt>' + esc(s.label) + "</dt><dd>" + esc(v) + "</dd></div>";
      }).join("") +
      "</dl></div>";
  }

  // ---------- about ----------
  function renderAbout() {
    document.getElementById("about").innerHTML =
      '<div class="container about-grid">' +
        '<div class="about-side reveal">' +
          '<p class="eyebrow">About me</p>' +
          '<h2 class="section-title" id="about-title">People first.<br>Data-informed.<br><em>Business-aligned.</em></h2>' +
          '<p class="about-kicker">' + esc(P.about.kicker) + "</p>" +
        "</div>" +
        '<div class="about-body">' +
          P.about.paragraphs.map(function (p, i) {
            return '<p class="reveal' + (i === 0 ? " lead" : "") + '">' + esc(p) + "</p>";
          }).join("") +
        "</div>" +
      "</div>";
  }

  // ---------- expertise ----------
  function renderExpertise() {
    document.getElementById("expertise").innerHTML =
      '<div class="container">' +
        sectionHead("expertise", "What I do", "Where I add the most value",
          "Building teams is about more than filling roles — it’s about finding people who move the business forward.") +
        '<div class="cards">' +
          P.expertise.map(function (x) {
            return '<article class="card reveal">' +
              '<span class="card-icon">' + icon(x.icon) + "</span>" +
              "<h3>" + esc(x.title) + "</h3>" +
              "<p>" + esc(x.text) + "</p>" +
              "</article>";
          }).join("") +
        "</div>" +
      "</div>";
  }

  // ---------- process ----------
  function renderProcess() {
    document.getElementById("process").innerHTML =
      '<div class="container">' +
        sectionHead("process", "My approach", esc(P.process.title), P.process.intro) +
        '<ol class="steps">' +
          P.process.steps.map(function (s, i) {
            return '<li class="step reveal">' +
              '<span class="step-num">' + String(i + 1).padStart(2, "0") + "</span>" +
              "<h3>" + esc(s.title) + "</h3>" +
              "<p>" + esc(s.text) + "</p>" +
              "</li>";
          }).join("") +
        "</ol>" +
      "</div>";
  }

  // ---------- experience ----------
  function renderExperience() {
    document.getElementById("experience").innerHTML =
      '<div class="container">' +
        sectionHead("experience", "Career", "Experience",
          years + "+ years across IT services and product companies in Hyderabad — growing from HR Executive to Talent Acquisition Lead.") +
        '<ol class="timeline">' +
          P.experience.map(function (e) {
            var isNow = e.end === "present";
            return '<li class="tl-item reveal' + (isNow ? " is-current" : "") + '">' +
              '<span class="tl-dot" aria-hidden="true"></span>' +
              '<article class="tl-card">' +
                '<header class="tl-head">' +
                  "<div>" +
                    "<h3>" + esc(e.role) + "</h3>" +
                    '<p class="tl-company">' + esc(e.company) + (isNow ? ' <span class="badge">Current</span>' : "") + "</p>" +
                  "</div>" +
                  '<p class="tl-dates"><span>' + fmtDate(e.start) + " – " + fmtDate(e.end) + "</span>" +
                    '<span class="tl-dur">' + fmtDuration(months(e.start, e.end)) + "</span></p>" +
                "</header>" +
                '<p class="tl-meta">' + icon("pin") + esc(e.location) + (e.note ? '<span class="tl-note">' + esc(e.note) + "</span>" : "") + "</p>" +
                (e.points && e.points.length
                  ? '<ul class="tl-points">' + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>"
                  : "") +
              "</article>" +
              "</li>";
          }).join("") +
        "</ol>" +
      "</div>";
  }

  // ---------- skills ----------
  function renderSkills() {
    document.getElementById("skills").innerHTML =
      '<div class="container">' +
        sectionHead("skills", "Toolkit", "Skills",
          "Skills endorsed by colleagues on LinkedIn. A tick marks a passed LinkedIn Skill Assessment.") +
        '<div class="skill-groups">' +
          P.skills.map(function (g) {
            return '<div class="skill-group reveal">' +
              "<h3>" + esc(g.group) + "</h3>" +
              '<ul class="pills">' +
                g.items.map(function (s) {
                  return '<li class="pill' + (s.verified ? " verified" : "") + '"' +
                    (s.verified ? ' title="Passed LinkedIn Skill Assessment"' : "") + ">" +
                    (s.verified ? icon("check") : "") + esc(s.name) +
                    (s.verified ? '<span class="sr-only"> (passed LinkedIn Skill Assessment)</span>' : "") +
                    "</li>";
                }).join("") +
              "</ul>" +
            "</div>";
          }).join("") +
        "</div>" +
      "</div>";
  }

  // ---------- education ----------
  function renderEducation() {
    document.getElementById("education").innerHTML =
      '<div class="container">' +
        sectionHead("education", "Learning", "Education &amp; certifications") +
        '<div class="edu-grid">' +
          '<div class="edu-col reveal">' +
            '<h3 class="edu-col-title">' + icon("cap") + "Education</h3>" +
            P.education.map(function (e) {
              return '<div class="edu-item">' +
                '<p class="edu-degree">' + esc(e.degree) + "</p>" +
                '<p class="edu-school">' + esc(e.school) + "</p>" +
                (e.years ? '<p class="edu-years">' + esc(e.years) + "</p>" : "") +
                "</div>";
            }).join("") +
          "</div>" +
          '<div class="edu-col reveal">' +
            '<h3 class="edu-col-title">' + icon("award") + "Certifications &amp; assessments</h3>" +
            P.certifications.map(function (c) {
              return '<div class="edu-item">' +
                '<p class="edu-degree">' + esc(c.name) + "</p>" +
                (c.issuer ? '<p class="edu-school">' + esc(c.issuer) + "</p>" : "") +
                "</div>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</div>";
  }

  // ---------- contact ----------
  function renderContact() {
    var c = P.contact;
    var links = [];
    links.push('<a class="btn btn-light" href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + icon("linkedin") + "Connect on LinkedIn</a>");
    if (c.email) links.push('<a class="btn btn-outline-light" href="mailto:' + esc(c.email) + '">' + icon("mail") + esc(c.email) + "</a>");
    if (c.phone) links.push('<a class="btn btn-outline-light" href="tel:' + esc(c.phone.replace(/\s+/g, "")) + '">' + icon("phone") + esc(c.phone) + "</a>");
    if (P.resume) links.push('<a class="btn btn-outline-light" href="' + esc(P.resume) + '" download>' + icon("download") + "Download résumé</a>");

    document.getElementById("contact").innerHTML =
      '<div class="container contact-inner reveal">' +
        avatar("avatar-sm") +
        '<p class="eyebrow">Get in touch</p>' +
        '<h2 class="contact-title" id="contact-title">' + esc(P.closing.title) + "</h2>" +
        '<p class="contact-text">' + esc(P.closing.text) + "</p>" +
        '<div class="contact-links">' + links.join("") + "</div>" +
        '<p class="contact-loc">' + icon("pin") + esc(P.location) + "</p>" +
      "</div>";
  }

  function renderFooter() {
    document.getElementById("footer").innerHTML =
      '<div class="container footer-inner">' +
        "<p>© " + new Date().getFullYear() + " " + esc(P.name) + "</p>" +
        '<p><a href="#top">Back to top ↑</a></p>' +
      "</div>";
    document.getElementById("brand-mark").textContent = P.initials;
    var parts = P.name.split(" ");
    var shortName = parts.length > 2 ? parts[0] + " " + parts[parts.length - 1] : P.name;
    document.getElementById("brand-name").innerHTML =
      '<span class="bn-full">' + esc(P.name) + '</span><span class="bn-short">' + esc(shortName) + "</span>";
  }

  renderHero();
  renderStats();
  renderAbout();
  renderExpertise();
  renderProcess();
  renderExperience();
  renderSkills();
  renderEducation();
  renderContact();
  renderFooter();

  // ---------- theme toggle ----------
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : !!(media && media.matches);
  }
  var themeBtn = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
  }
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeLabel();
  });
  syncThemeLabel();

  // ---------- mobile menu ----------
  var menuBtn = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!navLinks.classList.contains("open")); });
  navLinks.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // ---------- nav shadow on scroll ----------
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- active nav link ----------
  var linkMap = {};
  Array.prototype.forEach.call(navLinks.querySelectorAll("a"), function (a) {
    linkMap[a.getAttribute("href").slice(1)] = a;
  });

  // ---------- reveal on scroll ----------
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
  } else {
    root.classList.add("can-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = linkMap[en.target.id];
        if (a && en.isIntersecting) {
          Object.keys(linkMap).forEach(function (k) { linkMap[k].classList.remove("active"); });
          a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(linkMap).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
})();
