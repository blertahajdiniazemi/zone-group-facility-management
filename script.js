/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FACILITY MANAGEMENT — page builder
   ---------------------------------------------------------------------
   Builds every list, card and form option on the page from the data in
   services.js, then wires up the filters, the detail panel, the
   before/after slider and the quote form.

   You should not need to edit this file. To change the content, edit
   services.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_FM || {};
  var T = CFG.TEXT || {};
  var DISPLAY_PHONE = CFG.DISPLAY_PHONE || "";
  var CALL_PHONE = CFG.CALL_PHONE || "";
  var services = CFG.services || [];

  var activeFilter = "all";
  var lastFocused = null;

  /* Shown when an image is missing, so a wrong filename degrades into a
     placeholder instead of a broken icon. */
  var PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#192017"/>' +
          '<stop offset="100%" stop-color="#10140E"/>' +
        "</linearGradient></defs>" +
        '<rect width="400" height="300" fill="url(#p)"/>' +
        '<rect x="150" y="112" width="100" height="76" rx="8" fill="none" ' +
          'stroke="#7FA46D" stroke-width="2.2" opacity="0.7"/>' +
        '<path d="M170 150 L186 166 L230 128" fill="none" stroke="#B8C98B" ' +
          'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>' +
        '<text x="200" y="228" font-family="monospace" font-size="12" fill="#B8C98B" ' +
          'text-anchor="middle" opacity="0.55">' + (T.shtoFoto || "SHTO FOTO") + "</text>" +
      "</svg>"
    );

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value;
  }

  function attachImage(img, src) {
    if (!img) return;
    img.src = src || PLACEHOLDER;
    img.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER;
    };
  }

  /* -------------------------------------------------------------------
     Contact details, written into every placeholder on the page
     ------------------------------------------------------------------- */
  function fillSiteDetails() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }

    setText("topbarPhone", DISPLAY_PHONE);
    setText("footerPhone", DISPLAY_PHONE);
    setText("quotePhone", DISPLAY_PHONE);
    setText("hero-city", CFG.CITY || "—");
    setText("hero-updated", CFG.LAST_UPDATED || "—");
    setText("hero-count", services.length + " " + (T.aktive || ""));
    setText("footerCity", CFG.CITY || "—");
    setText("footerYear", String(new Date().getFullYear()));

    var mail = el("footerMail");
    if (mail && CFG.EMAIL) {
      mail.textContent = CFG.EMAIL;
      mail.setAttribute("href", "mailto:" + CFG.EMAIL);
    }
  }

  /* -------------------------------------------------------------------
     Service cards
     ------------------------------------------------------------------- */
  function buildCard(item, index, position) {
    var card = document.createElement("article");
    card.className = "card reveal";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", (T.shikoDetajet || "") + " " + item.title);
    card.setAttribute("data-delay", String(position % 3));

    card.innerHTML =
      '<figure class="card__figure">' +
        '<img class="card__photo" alt="" loading="lazy">' +
        '<span class="card__wash" aria-hidden="true"></span>' +
        '<span class="card__tag">' + esc(item.label || item.category) + "</span>" +
      "</figure>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__summary">' + esc(item.summary || "") + "</p>" +
        '<div class="card__foot">' +
          '<span class="card__cat">' + esc(item.category) + "</span>" +
          '<span class="card__more">' + esc(T.butoniDetajet || "Detajet") +
            ' <span aria-hidden="true">&rarr;</span></span>' +
        "</div>" +
      "</div>";

    attachImage(card.querySelector(".card__photo"), item.image);

    card.addEventListener("click", function () {
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderGrid(animate) {
    var grid = el("servicesGrid");
    var count = el("filterCount");
    if (!grid) return;

    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < services.length; i++) {
      if (activeFilter === "all" || services[i].category === activeFilter) visible.push(i);
    }

    if (count) {
      count.textContent = visible.length + " " +
        (visible.length === 1 ? (T.sherbimNjejes || "") : (T.sherbime || ""));
    }

    if (!visible.length) {
      grid.innerHTML =
        '<p class="grid__empty">' + esc(T.bosh || "") + " " +
        esc(DISPLAY_PHONE) + " " + esc(T.boshFund || "") + "</p>";
      return;
    }

    for (var j = 0; j < visible.length; j++) {
      var card = buildCard(services[visible[j]], visible[j], j);
      grid.appendChild(card);

      /* On a filter change the new set comes straight in; on first load
         the scroll observer handles it. */
      if (animate) {
        (function (node, order) {
          setTimeout(function () { node.classList.add("is-in"); }, 40 + order * 60);
        })(card, j);
      }
    }

    if (!animate && window.ZoneMotion && window.ZoneMotion.observe) {
      window.ZoneMotion.observe();
    }
  }

  function initFilters() {
    var buttons = document.querySelectorAll(".filter");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        if (this.classList.contains("is-active")) return;

        for (var k = 0; k < buttons.length; k++) buttons[k].classList.remove("is-active");
        this.classList.add("is-active");
        activeFilter = this.getAttribute("data-filter");

        var grid = el("servicesGrid");
        var cards = grid.querySelectorAll(".card");
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-in");

        setTimeout(function () { renderGrid(true); }, cards.length ? 220 : 0);
      });
    }
  }

  /* -------------------------------------------------------------------
     Detail panel
     ------------------------------------------------------------------- */
  function openDetail(index) {
    var item = services[index];
    if (!item) return;

    var panel = el("detail");
    var body = el("detailBody");
    if (!panel || !body) return;

    var scope = "";
    if (item.scope && item.scope.length) {
      scope = '<p class="detail__subhead">' + esc(T.perfshin || "") + "</p>" +
        '<ul class="detail__scope">';
      for (var i = 0; i < item.scope.length; i++) {
        scope += "<li>" + esc(item.scope[i]) + "</li>";
      }
      scope += "</ul>";
    }

    var good = "";
    if (item.good && item.good.length) {
      good = '<p class="detail__subhead">' + esc(T.pyetjeShpeshta || "") + "</p>" +
        '<ul class="detail__good">';
      for (var g = 0; g < item.good.length; g++) {
        good += "<li>" + esc(item.good[g]) + "</li>";
      }
      good += "</ul>";
    }

    body.innerHTML =
      '<img class="detail__photo" alt="">' +
      '<div class="detail__body">' +
        '<span class="detail__tag">' + esc(item.category) + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__headline">' + esc(item.headline || "") + "</p>" +
        '<p class="detail__text">' + esc(item.details || item.summary || "") + "</p>" +
        scope +
        good +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#oferta" data-close>' +
            "<span>" + esc(T.kerkoPerObjekt || "Kërko ofertë") + "</span>" +
            '<span class="btn__sweep" aria-hidden="true"></span></a>' +
          '<a class="btn btn--ghost" href="tel:' + esc(CALL_PHONE) + '">' +
            "<span>" + esc(T.butoniThirr || "Telefono") + "</span>" +
            '<span class="btn__sweep" aria-hidden="true"></span></a>' +
        "</div>" +
      "</div>";

    attachImage(body.querySelector(".detail__photo"), item.image);

    /* Preselect this service in the quote form, so "Kërko ofertë" from a
       service lands with the right box already ticked. */
    preselectService(item.title);

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;

    panel.addEventListener("click", function (event) {
      var closer = event.target.closest ? event.target.closest("[data-close]") : null;
      if (closer) closeDetail();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* -------------------------------------------------------------------
     Systems, building types, workflow, steps, reasons
     ------------------------------------------------------------------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function renderSystems() {
    var list = el("systemsList");
    if (!list) return;
    var out = "";
    (CFG.systems || []).forEach(function (item, i) {
      out +=
        '<li class="system reveal" data-delay="' + (i % 3) + '">' +
          '<h3 class="system__name"><span class="system__num">' + pad(i + 1) + "</span>" +
            esc(item.name) + "</h3>" +
          '<p class="system__note">' + esc(item.note) + "</p>" +
        "</li>";
    });
    list.innerHTML = out;
  }

  function renderTypes() {
    var list = el("typesList");
    if (!list) return;
    var out = "";
    (CFG.buildingTypes || []).forEach(function (name, i) {
      out += '<li class="chip reveal" data-delay="' + (i % 6) + '">' + esc(name) + "</li>";
    });
    list.innerHTML = out;
  }

  function renderWorkflow() {
    var list = el("flowList");
    if (!list) return;
    var out = "";
    (CFG.workflow || []).forEach(function (item) {
      out +=
        '<li class="flow__item">' +
          '<span class="flow__mark" aria-hidden="true"></span>' +
          '<h3 class="flow__step">' + esc(item.step) + "</h3>" +
          '<p class="flow__note">' + esc(item.note) + "</p>" +
        "</li>";
    });
    list.innerHTML = out;
  }

  function renderSteps() {
    var list = el("stepsList");
    if (!list) return;
    var out = "";
    (CFG.steps || []).forEach(function (item, i) {
      out +=
        '<li class="step reveal" data-delay="' + (i % 4) + '">' +
          '<span class="step__num">' + pad(i + 1) + "</span>" +
          '<h3 class="step__title">' + esc(item.title) + "</h3>" +
          '<p class="step__note">' + esc(item.note) + "</p>" +
        "</li>";
    });
    list.innerHTML = out;
  }

  function renderReasons() {
    var grid = el("reasonsGrid");
    if (!grid) return;
    var out = "";
    (CFG.reasons || []).forEach(function (item, i) {
      out +=
        '<article class="reason reveal" data-delay="' + (i % 4) + '">' +
          '<span class="reason__mark" aria-hidden="true"></span>' +
          '<h3 class="reason__title">' + esc(item.title) + "</h3>" +
          '<p class="reason__note">' + esc(item.note) + "</p>" +
        "</article>";
    });
    grid.innerHTML = out;
  }

  /* -------------------------------------------------------------------
     Before / after
     ------------------------------------------------------------------- */
  function initBeforeAfter() {
    var data = CFG.beforeAfter;
    var range = el("baRange");
    var frame = document.querySelector(".ba__frame");
    if (!data || !range || !frame) return;

    attachImage(el("baBefore"), data.before);
    attachImage(el("baAfter"), data.after);
    setText("baCaption", data.caption || "");

    function apply() {
      frame.style.setProperty("--ba", range.value + "%");
    }

    range.addEventListener("input", apply);
    apply();
  }

  /* -------------------------------------------------------------------
     Quote form
     ------------------------------------------------------------------- */
  var picked = {};

  function renderPicks() {
    var box = el("quotePicks");
    if (!box) return;

    (CFG.quoteServices || []).forEach(function (name) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pick";
      btn.setAttribute("data-service", name);
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = '<span class="pick__box" aria-hidden="true"></span><span>' +
        esc(name) + "</span>";

      btn.addEventListener("click", function () {
        var on = !picked[name];
        picked[name] = on;
        btn.classList.toggle("is-picked", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        hideError("errPicks");
      });

      box.appendChild(btn);
    });
  }

  /* Ticks a box in the quote form when the visitor comes from a service
     panel. Matches loosely, because the card titles are longer than the
     form's option names. */
  function preselectService(title) {
    var box = el("quotePicks");
    if (!box || !title) return;

    var lower = title.toLowerCase();
    var buttons = box.querySelectorAll(".pick");

    for (var i = 0; i < buttons.length; i++) {
      var name = buttons[i].getAttribute("data-service");
      var key = name.toLowerCase();
      if (lower.indexOf(key) !== -1 || key.indexOf(lower) !== -1) {
        if (!picked[name]) {
          picked[name] = true;
          buttons[i].classList.add("is-picked");
          buttons[i].setAttribute("aria-pressed", "true");
        }
        return;
      }
    }
  }

  function renderTypeOptions() {
    var select = el("fType");
    if (!select) return;
    (CFG.buildingTypes || []).forEach(function (name) {
      var option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      select.appendChild(option);
    });
    var other = document.createElement("option");
    other.value = zgT("Tjetër");
    other.textContent = zgT("Tjetër");
    select.appendChild(other);
  }

  function showError(id, input) {
    var node = el(id);
    if (node) node.hidden = false;
    if (input) input.classList.add("is-bad");
  }

  function hideError(id, input) {
    var node = el(id);
    if (node) node.hidden = true;
    if (input) input.classList.remove("is-bad");
  }

  function chosenServices() {
    var out = [];
    for (var key in picked) {
      if (picked[key]) out.push(key);
    }
    return out;
  }

  function validate() {
    var ok = true;
    var name = el("fName");
    var phone = el("fPhone");

    hideError("errPicks");
    hideError("errName", name);
    hideError("errPhone", phone);

    if (!chosenServices().length) {
      showError("errPicks");
      ok = false;
    }

    if (!name.value.trim()) {
      showError("errName", name);
      ok = false;
    }

    /* Deliberately loose: people write numbers in a dozen formats and a
       strict pattern rejects valid ones. We only insist on some digits. */
    var digits = phone.value.replace(/\D/g, "");
    if (digits.length < 6) {
      showError("errPhone", phone);
      ok = false;
    }

    if (!ok) {
      var first = document.querySelector(".field__error:not([hidden]), .form__error:not([hidden])");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    return ok;
  }

  function compose() {
    var lines = [];
    lines.push(zgT("KËRKESË PËR OFERTË — Zone Facility Management"));
    lines.push("");
    lines.push(zgT("Shërbimet: ") + chosenServices().join(", "));
    lines.push(zgT("Emri: ") + el("fName").value.trim());
    lines.push(zgT("Telefoni: ") + el("fPhone").value.trim());

    var type = el("fType").value;
    if (type) lines.push(zgT("Lloji i objektit: ") + type);

    var city = el("fCity").value.trim();
    if (city) lines.push(zgT("Qyteti: ") + city);

    var size = el("fSize").value.trim();
    if (size) lines.push(zgT("Sipërfaqja / njësitë: ") + size);

    var note = el("fNote").value.trim();
    if (note) {
      lines.push("");
      lines.push(zgT("Shënim: ") + note);
    }

    return lines.join("\n");
  }

  function confirmSent(message) {
    var note = el("formNote");
    if (!note) return;
    note.textContent = message;
    note.classList.add("is-good");
  }

  function initForm() {
    var form = el("quoteForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) return;

      var url = "https://wa.me/" + (CFG.WHATSAPP || "") +
        "?text=" + encodeURIComponent(compose());
      window.open(url, "_blank", "noopener");
      confirmSent(zgT("Kërkesa u hap në WhatsApp. Shtypni dërgo atje dhe ne kthehemi me përgjigje."));
    });

    var mailBtn = el("sendMail");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        if (!validate()) return;
        var subject = zgT("Kërkesë për ofertë — ") + (el("fName").value.trim() || zgT("Objekt"));
        window.location.href = "mailto:" + (CFG.EMAIL || "") +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(compose());
        confirmSent(zgT("Kërkesa u hap në programin tuaj të emailit. Shtypni dërgo atje."));
      });
    }

    /* Clear an error as soon as the visitor starts fixing it. */
    ["fName", "fPhone"].forEach(function (id) {
      var input = el(id);
      if (!input) return;
      input.addEventListener("input", function () {
        hideError(id === "fName" ? "errName" : "errPhone", input);
      });
    });
  }

  /* -------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------- */
  function initNav() {
    var toggle = el("navToggle");
    var nav = el("nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Hap menunë");
    }

    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Mbyll menunë" : "Hap menunë");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.classList.contains("nav__link")) close();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    renderSystems();
    renderTypes();
    renderWorkflow();
    renderSteps();
    renderReasons();
    renderPicks();
    renderTypeOptions();
    initBeforeAfter();
    initFilters();
    initDetail();
    initForm();
    initNav();
    renderGrid(false);
  });
})();
