/* Maxcren preview — shared behavior for the six pages.
   No dependencies. Every feature degrades to plain HTML without JS. */
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); toggle.focus(); }
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    window.matchMedia("(min-width: 861px)").addEventListener("change", function (m) { if (m.matches) setOpen(false); });
  }

  /* Scroll reveal: opacity/transform only, so layout never moves */
  var reveals = document.querySelectorAll(".reveal, .wave");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Audio demos: one custom control per <audio>, only one plays at a time */
  var fmt = function (s) {
    if (!isFinite(s)) return "0:00";
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ":" + (r < 10 ? "0" : "") + r;
  };
  var demos = Array.prototype.slice.call(document.querySelectorAll(".demo"));
  demos.forEach(function (demo) {
    var audio = demo.querySelector("audio");
    var btn = demo.querySelector(".demo-play");
    var wave = demo.querySelector(".demo-wave");
    if (!audio || !btn || !wave) return;
    var range = wave.querySelector("input");
    var fill = wave.querySelector(".wf");
    var cur = demo.querySelector(".cur");
    var dur = demo.querySelector(".dur");
    var paint = function () {
      var pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      fill.style.clipPath = "inset(0 " + (100 - pct).toFixed(2) + "% 0 0)";
    };
    var title = demo.querySelector(".demo-title").textContent;

    btn.addEventListener("click", function () {
      if (audio.paused) {
        demos.forEach(function (d) { var a = d.querySelector("audio"); if (a !== audio && !a.paused) a.pause(); });
        audio.play();
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", function () { demo.classList.add("playing"); btn.setAttribute("aria-label", "Pause " + title); });
    audio.addEventListener("pause", function () { demo.classList.remove("playing"); btn.setAttribute("aria-label", "Play " + title); });
    audio.addEventListener("loadedmetadata", function () { range.max = audio.duration; dur.textContent = fmt(audio.duration); });
    audio.addEventListener("timeupdate", function () {
      range.value = audio.currentTime;
      cur.textContent = fmt(audio.currentTime);
      paint();
      range.setAttribute("aria-valuetext", fmt(audio.currentTime) + " of " + fmt(audio.duration));
    });
    audio.addEventListener("ended", function () { audio.currentTime = 0; paint(); });
    range.addEventListener("input", function () {
      var seek = function () { audio.currentTime = Number(range.value) * (audio.duration ? 1 : 0); paint(); };
      if (audio.readyState === 0) {
        var target = Number(range.value) / Number(range.max || 100);
        audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); audio.currentTime = target * audio.duration; paint(); });
        audio.load();
      } else { seek(); }
    });
  });

  /* Filter lists (articles by topic, FAQ by text) */
  var filterRoot = document.querySelector("[data-filter-root]");
  if (filterRoot) {
    var items = Array.prototype.slice.call(filterRoot.querySelectorAll("[data-filter-item]"));
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter-chip]"));
    var search = document.querySelector("[data-filter-search]");
    var status = document.querySelector("[data-filter-status]");
    var empty = document.querySelector("[data-filter-empty]");
    var topic = "all";
    var apply = function () {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (el) {
        var okTopic = topic === "all" || el.getAttribute("data-topic") === topic;
        var okText = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
        var show = okTopic && okText;
        el.hidden = !show;
        if (show) shown++;
        if (q && show && el.tagName === "DETAILS") el.open = true;
      });
      filterRoot.querySelectorAll("[data-filter-group]").forEach(function (g) {
        g.hidden = !g.querySelector("[data-filter-item]:not([hidden])");
      });
      if (empty) empty.hidden = shown !== 0;
      if (status) {
        var noun = (status.getAttribute("data-noun") || "result,results").split(",");
        status.textContent = shown + " " + (shown === 1 ? noun[0] : noun[1]);
      }
    };
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        topic = chip.getAttribute("data-filter-chip");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
  }
})();
