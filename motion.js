/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FACILITY MANAGEMENT — motion engine
   ---------------------------------------------------------------------
   Zone Real Estate's engine simulated liquid: a spring meniscus, scroll
   velocity feeding wave chop, a viscous pointer wake. This one runs on
   a different idea — CYCLES AND COMPLETION. Nothing here wobbles.

     1. REVEAL   — content settles into place as it enters view.
     2. ROUTE    — the fixed rail on the right is an inspection round.
                   One node per zone of the page; nodes complete as you
                   pass them and stay completed.
     3. CYCLE    — the hero loop. Draws once, then a light runs it at a
                   constant speed forever, completing each stage in turn
                   and clearing at the top of every lap.
     4. FLOW     — the Kërkesa → Mbyllja row ticks itself off in order
                   the first time you reach it.
     5. FLOW VAR — scroll speed feeds --flow, which brightens the seam
                   lines a little. It is the only thing on the page that
                   reacts to how fast you move, and it is deliberately
                   subtle.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. REVEAL
     =================================================================== */
  var observer = null;

  var REVEAL_SELECTOR = ".reveal:not(.is-in), .seam:not(.is-in), .flow:not(.is-in)";

  function showAll() {
    var all = document.querySelectorAll(".reveal, .seam, .flow");
    for (var i = 0; i < all.length; i++) all[i].classList.add("is-in");
    completeFlow();
    startCycle();
  }

  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);

          if (entry.target.classList.contains("flow")) completeFlow();
          if (entry.target.id === "cycle") startCycle();
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(REVEAL_SELECTOR);
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2. THE INSPECTION ROUTE
     Built from whatever sections carry data-zone, so adding a section
     to index.html adds a node here automatically.
     =================================================================== */
  var zones = [];
  var nodes = [];
  var drawnEl, readoutEl, flagEl;
  var currentZone = -1;
  var flagTimer = null;

  function initRoute() {
    var host = document.getElementById("routeNodes");
    drawnEl = document.getElementById("routeDrawn");
    readoutEl = document.getElementById("routeReadout");
    flagEl = document.getElementById("routeFlag");
    if (!host) return;

    var sections = document.querySelectorAll("[data-zone]");
    if (!sections.length) return;

    for (var i = 0; i < sections.length; i++) {
      zones.push(sections[i]);

      var node = document.createElement("span");
      node.className = "route__node";
      /* Spread evenly down the track, first at the top, last at the end. */
      node.style.top = (sections.length === 1 ? 0 : (i / (sections.length - 1)) * 100) + "%";
      host.appendChild(node);
      nodes.push(node);
    }

    updateRoute();
    window.addEventListener("scroll", updateRoute, { passive: true });
    window.addEventListener("resize", updateRoute, { passive: true });
  }

  function updateRoute() {
    if (!zones.length) return;

    /* The zone you are in is the last one whose top has passed the
       upper third of the viewport. */
    var line = window.innerHeight * 0.34;
    var index = 0;

    for (var i = 0; i < zones.length; i++) {
      if (zones[i].getBoundingClientRect().top <= line) index = i;
    }

    if (drawnEl) {
      var span = zones.length === 1 ? 100 : (index / (zones.length - 1)) * 100;
      drawnEl.style.height = span + "%";
    }

    if (readoutEl) {
      readoutEl.textContent = padTwo(index + 1) + "/" + padTwo(zones.length);
    }

    for (var n = 0; n < nodes.length; n++) {
      nodes[n].classList.toggle("is-done", n < index);
      nodes[n].classList.toggle("is-current", n === index);
    }

    if (index !== currentZone) {
      currentZone = index;
      raiseFlag(zones[index].getAttribute("data-zone"));

      /* Some zones have no nav link of their own. Rather than clearing the
         header entirely as you pass through them, walk back to the last
         zone that does have one — the visitor is still "under" it. */
      for (var z = index; z >= 0; z--) {
        if (navLinkFor(zones[z].id)) { markNav(zones[z].id); break; }
      }
    }
  }

  function navLinkFor(id) {
    return document.querySelector('.nav__link[href="#' + id + '"]');
  }

  function padTwo(n) { return (n < 10 ? "0" : "") + n; }

  /* The zone name appears beside the rail as you enter it, then clears.
     A permanent label would be clutter; a moment of one is orientation. */
  function raiseFlag(name) {
    if (!flagEl || !name) return;
    flagEl.textContent = name;
    flagEl.classList.add("is-shown");
    clearTimeout(flagTimer);
    flagTimer = setTimeout(function () {
      flagEl.classList.remove("is-shown");
    }, 1800);
  }

  function markNav(id) {
    var links = document.querySelectorAll(".nav__link");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      links[i].classList.toggle("is-current", href === "#" + id);
    }
  }

  /* ===================================================================
     3. THE MAINTENANCE CYCLE
     Six stages, 2.4s each, 14.4s a lap — the same period as the CSS
     animation on the pulse, so the light and the statuses stay together.
     =================================================================== */
  var STAGE_MS = 2400;
  var cycleStarted = false;

  function startCycle() {
    if (cycleStarted) return;
    var cycle = document.getElementById("cycle");
    if (!cycle) return;
    cycleStarted = true;

    var stages = cycle.querySelectorAll(".cycle__stage");
    var label = document.getElementById("cycleStage");
    if (!stages.length) return;

    function nameOf(i) {
      var text = stages[i].querySelector(".cycle__label");
      return text ? text.textContent : "";
    }

    if (reduced) {
      /* No lap. Show the whole round as complete and name the first
         stage, so the graphic still reads as a finished cycle. */
      for (var s = 0; s < stages.length; s++) stages[s].classList.add("is-done");
      if (label) label.textContent = nameOf(0);
      return;
    }

    var index = 0;

    function land(i) {
      for (var s = 0; s < stages.length; s++) {
        stages[s].classList.toggle("is-active", s === i);
        stages[s].classList.toggle("is-done", s < i);
      }
      if (label) label.textContent = nameOf(i);
    }

    /* Wait for the ring to finish drawing before the light sets off. */
    setTimeout(function () {
      cycle.classList.add("is-running");
      land(0);
      setInterval(function () {
        index = (index + 1) % stages.length;
        land(index);
      }, STAGE_MS);
    }, 2400);
  }

  /* ===================================================================
     4. THE REQUEST FLOW
     Ticks itself off once, in order, the first time it is reached.
     =================================================================== */
  var flowDone = false;

  function completeFlow() {
    if (flowDone) return;
    var list = document.getElementById("flowList");
    if (!list) return;
    flowDone = true;

    var items = list.querySelectorAll(".flow__item");

    if (reduced) {
      for (var r = 0; r < items.length; r++) items[r].classList.add("is-done");
      return;
    }

    for (var i = 0; i < items.length; i++) {
      (function (item, order) {
        setTimeout(function () { item.classList.add("is-done"); }, 260 + order * 240);
      })(items[i], i);
    }
  }

  /* ===================================================================
     5. SCROLL SPEED → --flow
     The only reactive variable on the page. It brightens the seam lines
     while you move and drains back when you stop.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;
  var flow = 0;

  function initFlow() {
    if (reduced) return;
    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function onScroll() {
    var y = window.pageYOffset;
    velocity = Math.min(1, velocity + Math.abs(y - lastY) / 240);
    lastY = y;
  }

  function tick() {
    velocity *= 0.90;
    flow += (velocity - flow) * 0.14;
    root.style.setProperty("--flow", flow.toFixed(3));
    requestAnimationFrame(tick);
  }

  /* ===================================================================
     Sticky header shadow once you leave the top of the page
     =================================================================== */
  function initTopbar() {
    var bar = document.getElementById("topbar");
    if (!bar) return;
    function check() {
      bar.classList.toggle("is-stuck", window.pageYOffset > 12);
    }
    window.addEventListener("scroll", check, { passive: true });
    check();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initRoute();
    initFlow();
    initTopbar();

    /* If the cycle is already on screen at load, the observer fires
       straight away; this is a belt-and-braces start for browsers that
       do not. */
    setTimeout(startCycle, 1200);
  });

  /* Lets script.js re-register cards after a filter change. */
  window.ZoneMotion = { observe: observeAll };
})();
