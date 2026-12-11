/* ============================================================================
   main.js: renders content.js into the page and adds the small interactions
   (theme toggle, mobile menu, active nav link, fade-in on scroll, case-study
   window, contact form). No libraries, no build step.

   You shouldn't need to edit this file to change content: use content.js.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  if (!S) {
    console.error("content.js didn't load. Check it for a missing comma or quote.");
    return;
  }
  var P = S.person || {};
  var root = document.documentElement;

  /* ---------------------------------------------------------------- Helpers */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  // Escape text before it goes into HTML.
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Escaped text, with any [placeholder] highlighted so it's easy to spot.
  function txt(value) {
    return esc(value).replace(/\[([^\]]+)\]/g, '<mark class="todo" title="Placeholder: replace this in content.js">[$1]</mark>');
  }

  // Escaped URL (spaces in file names are allowed).
  function href(value) { return esc(String(value || "").replace(/ /g, "%20")); }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';
  }

  var NEW_TAB = ' target="_blank" rel="noopener noreferrer"';
  var NEW_TAB_SR = '<span class="sr-only"> (opens in a new tab)</span>';
  function isExternal(url) { return /^https?:\/\//i.test(url || ""); }

  // Run each part on its own so one mistake doesn't blank the whole page.
  function safe(name, fn) {
    try { fn(); } catch (err) { console.error("Couldn't render " + name + ":", err); }
  }

  /* ------------------------------------------------------- Simple bindings */
  function renderBindings() {
    $$("[data-bind]").forEach(function (el) {
      el.textContent = P[el.getAttribute("data-bind")] || "";
    });
    if (P.availability) $("#hero-status").hidden = false;

    $$("[data-intro]").forEach(function (el) {
      el.innerHTML = txt((S.intros || {})[el.getAttribute("data-intro")]);
    });

    $("#year").textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ Hero */
  function renderHeroLinks() {
    var links = [
      P.github && { url: P.github, label: "GitHub", icon: "github" },
      P.linkedin && { url: P.linkedin, label: "LinkedIn", icon: "linkedin" },
      P.resume && { url: P.resume, label: "Résumé", icon: "file", newTab: true },
    ].filter(Boolean);

    $("#hero-links").innerHTML = links.map(function (l) {
      var blank = isExternal(l.url) || l.newTab;
      return '<li><a href="' + href(l.url) + '"' + (blank ? NEW_TAB : "") + ">" +
        icon(l.icon) + esc(l.label) + (blank ? NEW_TAB_SR : "") + "</a></li>";
    }).join("");
  }

  // Decorative diagram: messy inputs -> pipeline -> trusted outputs.
  function drawPipeline() {
    // [x, y, shape (c = circle, s = square), radius, rotation, noisy?]
    var sources = [
      [40, 64, "c", 8], [112, 44, "s", 12, 18, true], [76, 126, "s", 10, -12],
      [136, 170, "c", 5], [38, 214, "c", 11, 0, true], [106, 246, "s", 8, 30],
      [62, 300, "s", 13, -8], [130, 322, "c", 7], [44, 376, "c", 6, 0, true],
      [112, 390, "s", 10, 14],
    ];
    var hub = { x: 196, y: 186, w: 132, h: 72 };
    var hubL = [hub.x, hub.y + hub.h / 2];
    var hubR = [hub.x + hub.w, hub.y + hub.h / 2];
    var table = { x: 376, y: 96, w: 136, h: 140 };
    var chart = { x: 376, y: 262, w: 136, h: 100 };
    var animated = [0, 2, 4, 5, 7, 9];

    function curve(x1, y1, x2, y2) {
      var dx = Math.max(24, (x2 - x1) * 0.55);
      return "M" + x1 + " " + y1 + " C" + (x1 + dx) + " " + y1 + " " + (x2 - dx) + " " + y2 + " " + x2 + " " + y2;
    }
    function flow(d, i) {
      var dur = (2.8 + (i % 4) * 0.45).toFixed(2);
      var delay = (-(i * 0.77) % 3).toFixed(2);
      return '<path class="viz-flow" pathLength="100" d="' + d + '" style="--dur:' + dur + "s;--delay:" + delay + 's"/>';
    }

    var wires = "", flows = "", shapes = "";
    sources.forEach(function (s, i) {
      var d = curve(s[0] + s[3] + 2, s[1], hubL[0], hubL[1]);
      wires += '<path class="viz-wire" d="' + d + '"/>';
      if (animated.indexOf(i) > -1) flows += flow(d, i);
      var cls = "viz-src" + (s[5] ? " is-noisy" : "");
      shapes += s[2] === "c"
        ? '<circle class="' + cls + '" cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[3] + '"/>'
        : '<rect class="' + cls + '" x="' + (s[0] - s[3]) + '" y="' + (s[1] - s[3]) + '" width="' + s[3] * 2 +
          '" height="' + s[3] * 2 + '" rx="2.5" transform="rotate(' + (s[4] || 0) + " " + s[0] + " " + s[1] + ')"/>';
    });

    [[table.x, table.y + table.h / 2], [chart.x, chart.y + chart.h / 2]].forEach(function (end, i) {
      var d = curve(hubR[0], hubR[1], end[0], end[1]);
      wires += '<path class="viz-wire" d="' + d + '"/>';
      flows += flow(d, i + 3);
    });

    // Table: a header row and four tidy rows of "cells"
    var cols = [[390, 26], [426, 40], [476, 24]];
    var cells = "";
    cols.forEach(function (c) {
      cells += '<rect class="viz-cell-head" x="' + c[0] + '" y="' + (table.y + 11) + '" width="' + c[1] + '" height="6" rx="3"/>';
    });
    for (var r = 0; r < 4; r++) {
      var cy = table.y + 28 + r * 26 + 13;
      if (r > 0) cells += '<path class="viz-wire" d="M' + table.x + " " + (cy - 13) + "h" + table.w + '"/>';
      cols.forEach(function (c, j) {
        var w = c[1] - ((r + j) % 3) * 5;
        cells += '<rect class="viz-cell" x="' + c[0] + '" y="' + (cy - 3) + '" width="' + w + '" height="6" rx="3"/>';
      });
    }

    // Chart: five bars, the last one highlighted
    var bars = "";
    [22, 36, 28, 48, 62].forEach(function (h, i) {
      bars += '<rect class="viz-bar' + (i === 4 ? " is-hi" : "") + '" x="' + (392 + i * 24) + '" y="' + (346 - h) +
        '" width="14" height="' + h + '" rx="3"/>';
    });

    $("#hero-visual").innerHTML =
      '<svg viewBox="0 0 520 444" focusable="false" role="presentation">' +
        '<defs><clipPath id="viz-table-clip"><rect x="' + table.x + '" y="' + table.y + '" width="' + table.w + '" height="' + table.h + '" rx="12"/></clipPath></defs>' +
        wires + flows + shapes +
        '<rect class="viz-node" x="' + hub.x + '" y="' + hub.y + '" width="' + hub.w + '" height="' + hub.h + '" rx="14"/>' +
        '<text class="viz-title" x="' + (hub.x + hub.w / 2) + '" y="' + (hub.y + 32) + '" text-anchor="middle" dominant-baseline="auto">Pipeline</text>' +
        '<text class="viz-label viz-sub" x="' + (hub.x + hub.w / 2) + '" y="' + (hub.y + 52) + '" text-anchor="middle">clean · model</text>' +
        '<rect class="viz-card" x="' + table.x + '" y="' + table.y + '" width="' + table.w + '" height="' + table.h + '" rx="12"/>' +
        '<g clip-path="url(#viz-table-clip)"><rect class="viz-head" x="' + table.x + '" y="' + table.y + '" width="' + table.w + '" height="28"/></g>' +
        cells +
        '<rect class="viz-card" x="' + chart.x + '" y="' + chart.y + '" width="' + chart.w + '" height="' + chart.h + '" rx="12"/>' +
        '<path class="viz-wire" d="M388 346.5h116"/>' + bars +
        '<text class="viz-label" x="90" y="438" text-anchor="middle">Raw sources</text>' +
        '<text class="viz-label" x="444" y="438" text-anchor="middle">Trusted data</text>' +
      "</svg>";
  }

  /* ----------------------------------------------------------------- About */
  function renderAbout() {
    var A = S.about || {};
    $("#about-text").innerHTML = (A.paragraphs || []).map(function (p) {
      return "<p>" + txt(p) + "</p>";
    }).join("");

    var avatar = P.photo
      ? '<img class="avatar" src="' + href(P.photo) + '" alt="Portrait of ' + esc(P.name) + '" width="72" height="72" loading="lazy" decoding="async">'
      : '<div class="avatar avatar-initials" aria-hidden="true">' + esc(P.initials) + "</div>";

    $("#profile-card").innerHTML =
      '<div class="profile-top">' + avatar +
        '<div><p class="profile-name">' + esc(P.name) + '</p><p class="profile-role">' + esc(P.role) + "</p></div>" +
      "</div>" +
      '<dl class="facts">' + (A.facts || []).map(function (f) {
        return "<div><dt>" + esc(f.label) + "</dt><dd>" + txt(f.value) + "</dd></div>";
      }).join("") + "</dl>";
  }

  /* ------------------------------------------------------------ Experience */
  function tagList(tags, label) {
    if (!tags || !tags.length) return "";
    return '<ul class="tags" aria-label="' + esc(label) + '">' + tags.map(function (t) {
      return '<li class="tag">' + esc(t) + "</li>";
    }).join("") + "</ul>";
  }

  function renderExperience() {
    $("#timeline").innerHTML = (S.experience || []).map(function (job) {
      var current = job.current ? '<span class="tl-current">Current role</span>' : "";
      var note = job.note ? ' <span class="tl-note">(' + txt(job.note) + ")</span>" : "";
      return (
        '<li class="tl-item' + (job.current ? " is-current" : "") + '" data-reveal>' +
          '<div class="tl-side">' +
            '<p class="tl-period">' + txt(job.period) + "</p>" +
            (job.location ? '<p class="tl-loc">' + txt(job.location) + "</p>" : "") +
            current +
          "</div>" +
          '<div class="tl-rail" aria-hidden="true"></div>' +
          '<article class="tl-card">' +
            '<p class="tl-meta"><span>' + txt(job.period) + "</span>" +
              (job.location ? "<span>" + txt(job.location) + "</span>" : "") + current + "</p>" +
            '<h3 class="tl-role">' + txt(job.role) + "</h3>" +
            '<p class="tl-company">' + txt(job.company) + note + "</p>" +
            (job.summary ? '<p class="tl-summary">' + txt(job.summary) + "</p>" : "") +
            '<ul class="tl-highlights">' + (job.highlights || []).map(function (h) {
              return "<li>" + txt(h) + "</li>";
            }).join("") + "</ul>" +
            tagList(job.tags, "Tools and skills") +
          "</article>" +
        "</li>"
      );
    }).join("");
  }

  /* -------------------------------------------------------------- Projects */
  function projectLinks(p, asButtons) {
    var L = p.links || {};
    var items = [
      L.live && { url: L.live, label: "Live demo", icon: "external" },
      L.demo && !(asButtons && p.video) && { url: L.demo, label: "Demo video", icon: "play" },
      L.github && { url: L.github, label: asButtons ? "Code on GitHub" : "Code", icon: "github" },
    ].filter(Boolean);

    return items.map(function (l, i) {
      var blank = isExternal(l.url);
      var cls = asButtons ? "btn " + (i === 0 ? "btn-primary" : "btn-ghost") : "text-link";
      var context = asButtons ? "" : '<span class="sr-only"> for ' + esc(p.title) + "</span>";
      return '<a class="' + cls + '" href="' + href(l.url) + '"' + (blank ? NEW_TAB : "") + ">" +
        icon(l.icon) + esc(l.label) + context + (blank ? NEW_TAB_SR : "") + "</a>";
    }).join("");
  }

  function renderProjects() {
    var projects = S.projects || [];
    var extras = 0;

    $("#project-grid").innerHTML = projects.map(function (p, i) {
      var hasCase = !!p.caseStudy;
      if (!p.featured) extras++;
      var title = hasCase
        ? '<button type="button" class="card-open" data-project="' + esc(p.id) + '" aria-haspopup="dialog">' + esc(p.title) + "</button>"
        : esc(p.title);
      return (
        '<article class="card' + (hasCase ? " is-clickable" : "") + (p.featured ? "" : " is-extra") + '"' +
          (p.featured ? "" : " hidden") + ' data-reveal style="--delay:' + (i % 3) * 70 + 'ms">' +
          (p.category ? '<p class="kicker">' + esc(p.category) + "</p>" : "") +
          '<h3 class="card-title">' + title + "</h3>" +
          '<p class="card-summary">' + txt(p.summary) + "</p>" +
          tagList(p.tags, "Technologies") +
          '<div class="card-foot">' +
            '<div class="card-links">' + projectLinks(p, false) + "</div>" +
            (hasCase ? '<span class="card-more" aria-hidden="true">Case study ' + icon("arrow") + "</span>" : "") +
          "</div>" +
        "</article>"
      );
    }).join("");

    // "Show more projects" toggle
    var more = $("#more-projects");
    if (!extras) return;
    var label = function (open) { return open ? "Show fewer projects" : "Show more projects (" + extras + ")"; };
    more.textContent = label(false);
    more.hidden = false;
    more.addEventListener("click", function () {
      var open = more.getAttribute("aria-expanded") !== "true";
      var cards = $$(".card.is-extra");
      cards.forEach(function (c) { c.hidden = !open; });
      more.setAttribute("aria-expanded", String(open));
      more.textContent = label(open);
      if (open && cards[0]) {
        var first = cards[0].querySelector("a, button");
        if (first) first.focus({ preventScroll: false });
      }
    });
  }

  /* ------------------------------------------------------ Case-study dialog */
  function setupDialog() {
    var dialog = $("#case-dialog");
    var body = $("#case-body");
    var opener = null;

    function open(id, trigger) {
      var p = (S.projects || []).filter(function (x) { return x.id === id; })[0];
      if (!p || !p.caseStudy) return;
      var c = p.caseStudy;

      $("#case-kicker").textContent = p.category || "";
      $("#case-title").textContent = p.title;

      var media = p.video
        ? '<div class="case-media"><video controls preload="none" playsinline' +
            (p.poster ? ' poster="' + href(p.poster) + '"' : "") +
            ' aria-label="Demo video of ' + esc(p.title) + '"><source src="' + href(p.video) + '" type="video/mp4">' +
            'Your browser can’t play this video. <a href="' + href(p.video) + '">Download it</a>.</video></div>'
        : "";

      var steps = [["Problem", c.problem], ["Approach", c.approach], ["Result", c.result]]
        .filter(function (s) { return s[1]; })
        .map(function (s) {
          return '<div class="case-step"><h3>' + s[0] + "</h3><p>" + txt(s[1]) + "</p></div>";
        }).join("");

      var links = projectLinks(p, true);

      body.innerHTML = media + tagList(p.tags, "Technologies") +
        '<div class="case-steps">' + steps + "</div>" +
        (links ? '<div class="case-links">' + links + "</div>" : "");

      opener = trigger || null;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      dialog.scrollTop = 0;
    }

    function close() {
      if (typeof dialog.close === "function") dialog.close();
      else { dialog.removeAttribute("open"); onClose(); }
    }

    function onClose() {
      var v = body.querySelector("video");
      if (v) v.pause();
      if (opener) opener.focus();
    }

    dialog.addEventListener("close", onClose);
    $("#case-close").addEventListener("click", close);
    // Click on the dimmed backdrop closes the window.
    dialog.addEventListener("click", function (e) { if (e.target === dialog) close(); });

    $("#project-grid").addEventListener("click", function (e) {
      var btn = e.target.closest(".card-open");
      if (btn) open(btn.getAttribute("data-project"), btn);
    });
  }

  /* ---------------------------------------------------------------- Skills */
  function renderSkills() {
    var groups = (S.skills || []).map(function (g) {
      var core = (g.core || []).map(function (s) {
        return '<li class="tag tag-core">' + esc(s) + '<span class="sr-only">, core skill</span></li>';
      });
      var familiar = (g.familiar || []).map(function (s) {
        return '<li class="tag tag-familiar">' + esc(s) + "</li>";
      });
      return "<h3>" + esc(g.name) + '</h3><ul class="tags">' + core.concat(familiar).join("") + "</ul>";
    });

    // Certifications sit in the same grid, as the last card.
    var certs = S.certifications || [];
    if (certs.length) {
      groups.push('<h3>Certifications</h3><ul class="certs-list">' + certs.map(function (c) {
        return "<li>" + esc(c.name) + (c.year ? "<span>" + esc(c.year) + "</span>" : "") + "</li>";
      }).join("") + "</ul>");
    }

    $("#skills-grid").innerHTML = groups.map(function (html, i) {
      return '<section class="skill-group" data-reveal style="--delay:' + (i % 3) * 70 + 'ms">' + html + "</section>";
    }).join("");
  }

  /* --------------------------------------------------------------- Contact */
  function prettyUrl(url) {
    return String(url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }

  function renderContact() {
    var rows = [
      P.email && { url: "mailto:" + P.email, text: P.email, icon: "mail", label: "Email" },
      P.linkedin && { url: P.linkedin, text: prettyUrl(P.linkedin), icon: "linkedin", label: "LinkedIn" },
      P.github && { url: P.github, text: prettyUrl(P.github), icon: "github", label: "GitHub" },
      P.location && { text: P.location, icon: "pin", label: "Location" },
    ].filter(Boolean);

    $("#contact-list").innerHTML = rows.map(function (r) {
      var inner = '<span class="ico">' + icon(r.icon) + '</span><span><span class="sr-only">' + esc(r.label) + ": </span>" + esc(r.text) + "</span>";
      if (!r.url) return '<li><span class="row">' + inner + "</span></li>";
      var blank = isExternal(r.url);
      return '<li><a href="' + href(r.url) + '"' + (blank ? NEW_TAB : "") + ">" + inner + (blank ? NEW_TAB_SR : "") + "</a></li>";
    }).join("");

    var resume = $("#resume-btn");
    if (P.resume) {
      resume.href = String(P.resume).replace(/ /g, "%20");
      resume.setAttribute("download", (P.name || "Resume").replace(/\s+/g, "-") + "-Resume.pdf");
    } else {
      resume.remove();
    }
  }

  function setupForm() {
    var form = $("#contact-form");
    var status = $("#form-status");
    var submit = $("#cf-submit");
    var fields = ["cf-name", "cf-email", "cf-message"].map(function (id) { return $("#" + id); });
    var mail = '<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a>";

    function setStatus(html, kind) {
      status.className = "form-status" + (kind ? " is-" + kind : "");
      status.innerHTML = html;
    }

    function showError(field, show) {
      var err = $("#" + field.id + "-error");
      err.hidden = !show;
      if (show) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", err.id);
      } else {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    }

    function validate() {
      var firstBad = null;
      fields.forEach(function (f) {
        var ok = f.value.trim() !== "" && f.checkValidity();
        showError(f, !ok);
        if (!ok && !firstBad) firstBad = f;
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    }

    fields.forEach(function (f) {
      f.addEventListener("input", function () {
        if (f.getAttribute("aria-invalid") === "true" && f.value.trim() !== "" && f.checkValidity()) showError(f, false);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) { setStatus("Please fix the highlighted fields.", "error"); return; }
      if (form.elements._gotcha.value) return; // a bot filled the hidden field

      var name = fields[0].value.trim();
      var email = fields[1].value.trim();
      var message = fields[2].value.trim();
      var endpoint = (S.contact || {}).formEndpoint;

      // No form service configured: open the visitor's email app instead.
      if (!endpoint) {
        var subject = "Portfolio inquiry from " + name;
        var bodyText = message + "\n\n" + name + "\n" + email;
        window.location.href = "mailto:" + P.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText);
        setStatus("Your email app should open with the message ready to send. If it doesn’t, email me at " + mail + ".");
        return;
      }

      // Form service configured (e.g. Formspree): send it directly.
      submit.disabled = true;
      setStatus("Sending…");
      fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          setStatus("Thanks, " + esc(name) + ". Your message is on its way and I’ll reply soon.", "success");
        })
        .catch(function () {
          setStatus("Sorry, that didn’t send. Please email me directly at " + mail + ".", "error");
        })
        .then(function () { submit.disabled = false; });
    });
  }

  /* ------------------------------------------------------------ Theme toggle */
  function setupTheme() {
    var btn = $("#theme-toggle");
    var meta = $('meta[name="theme-color"]');
    function apply(t) {
      root.setAttribute("data-theme", t);
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
      if (meta) meta.setAttribute("content", t === "dark" ? "#0b0d10" : "#fafaf9");
    }
    apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: fine */ }
    });
  }

  /* ------------------------------------------------------ Header + mobile menu */
  function setupNav() {
    var header = $(".site-header");
    var toggle = $("#menu-toggle");
    var navLinks = $$(".nav-links a");

    function setMenu(open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    navLinks.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (header.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 821px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });

    // Header background appears once you scroll.
    var ticking = false;
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      // At the very bottom, highlight Contact even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    // Highlight the nav link of the section in the middle of the screen.
    function setActive(id) {
      navLinks.forEach(function (a) {
        if (a.hash === "#" + id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { spy.observe(s); });
    }
  }

  /* ------------------------------------------------------- Fade-in on scroll */
  function setupReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("has-observer");
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); revealer.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    $$("[data-reveal]").forEach(function (el) { revealer.observe(el); });
  }

  /* ------------------------------------------- Placeholder reminder (console) */
  function countPlaceholders() {
    var n = 0;
    (function walk(v) {
      if (typeof v === "string") n += (v.match(/\[[^\]]+\]/g) || []).length;
      else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { walk(v[k]); });
    })(S);
    if (n) console.info("content.js: " + n + " placeholder(s) left to fill in. They're highlighted in yellow on the page.");
  }

  /* ------------------------------------------------------------------- Boot */
  safe("text", renderBindings);
  safe("hero links", renderHeroLinks);
  safe("hero diagram", drawPipeline);
  safe("about", renderAbout);
  safe("experience", renderExperience);
  safe("projects", renderProjects);
  safe("skills", renderSkills);
  safe("contact", renderContact);
  safe("case studies", setupDialog);
  safe("contact form", setupForm);
  safe("theme toggle", setupTheme);
  safe("navigation", setupNav);
  safe("animations", setupReveal);
  countPlaceholders();
})();
