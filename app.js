// Language switching (ar/fr/en with RTL), WhatsApp links, prices, downloads and the hero demo.
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var I18N = window.I18N || {};
  var LANGS = ["ar", "fr", "en"];
  var INDUSTRIES = ["inspection", "insurance", "clinic", "contracts", "maintenance"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = pickLanguage();

  function pickLanguage() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem("lang"); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var nav = (navigator.languages || [navigator.language || "fr"]).map(function (l) { return String(l).slice(0, 2); });
    for (var i = 0; i < nav.length; i++) if (LANGS.indexOf(nav[i]) >= 0) return nav[i];
    return "fr";
  }

  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || "";
    vars = Object.assign({ product: CFG.productName || "vpSMS", days: CFG.trialDays || 14 }, vars || {});
    return s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  function waLink(text) {
    return "https://wa.me/" + String(CFG.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
  }

  // ---------------------------------------------------------------- pricing: one subscription, 1/2/3/12 months
  var P = Object.assign({ month: 3300, discount: 10, durations: [1, 2, 3, 12] }, CFG.pricing || {});
  var months = P.durations[0];

  function money(n) {
    // the digits are isolated left-to-right, so "3 300" is not reordered inside Arabic text
    return "\u2066" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u2069\u00A0" + t("price.currency");
  }
  function durationLabel(m) { return t("price.m" + m) || t("price.months", { n: m }); }
  function quote(m) {
    var full = m * P.month, save = m >= 12 ? Math.round(full * P.discount / 100) : 0;
    return { full: full, save: save, total: full - save };
  }
  function renderPricing() {
    var box = document.querySelector(".durations");
    if (!box) return;
    document.getElementById("price-month").textContent = money(P.month);
    if (!box.children.length) {
      P.durations.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("role", "radio");
        b.dataset.months = m;
        b.addEventListener("click", function () { months = m; renderPricing(); });
        box.appendChild(b);
      });
    }
    Array.prototype.forEach.call(box.children, function (b) {
      var m = +b.dataset.months;
      b.textContent = durationLabel(m);
      if (m >= 12 && P.discount) {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "-" + P.discount + "%";
        b.appendChild(badge);
      }
      b.setAttribute("aria-checked", String(m === months));
    });
    var q = quote(months);
    document.getElementById("price-total").textContent = t("price.total", { total: money(q.total) });
    document.getElementById("price-save").textContent = q.save ? t("price.save", { full: money(q.full), save: money(q.save) }) : "";
    var cta = document.getElementById("price-cta");
    cta.textContent = t("price.cta", { months: durationLabel(months) });
    cta.href = waLink(t("wa.sub", { months: durationLabel(months), total: money(q.total) }));
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        el.setAttribute(p[0], t(p[1]));
      });
    });
    document.title = t(document.documentElement.dataset.title || "meta.title");
    document.querySelectorAll("[data-product]").forEach(function (el) { el.textContent = CFG.productName || "vpSMS"; });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });

    // WhatsApp links with a prefilled message
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var kind = a.dataset.wa, text = t("wa.hello");
      if (kind === "download") text = t("wa.download");
      if (kind !== "sub") a.href = waLink(text);
    });
    renderPricing();

    renderDownloads();
    document.querySelector(".year").textContent = new Date().getFullYear();
    updatePauseLabel();
    renderIndustry(true);
  }

  // ---------------------------------------------------------------- download page
  function visitorSystem() {
    var ua = navigator.userAgent, touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua) || touchMac) return "mobile";
    if (/Macintosh/.test(ua)) return "mac";
    return /Linux|X11/.test(ua) && !/Windows/.test(ua) ? "linux" : "windows";
  }
  function renderDownloads() {
    var page = document.querySelector(".dl-hero");
    if (!page) return;
    var D = CFG.downloads || {}, files = D.files || {}, sys = visitorSystem();
    var size = function (f) { return t("dl.mb", { n: Math.round(f.size / 1e6) }); };
    var best = files[sys], cta = page.querySelector(".dl-main"), hint = page.querySelector(".dl-hint");
    cta.hidden = hint.hidden = !best;
    if (best) {
      cta.href = D.base + best.name;
      cta.querySelector("span").textContent = t("dl.for." + sys);
      var date = new Date(D.date + "T12:00:00").toLocaleDateString(lang === "ar" ? "ar-DZ" : lang, { year: "numeric", month: "long", day: "numeric" });
      hint.textContent = t("dl.hint", { version: D.version, date: date, size: size(best) });
    }
    page.querySelector(".dl-mobile").hidden = sys !== "mobile";
    page.querySelector(".dl-mac").hidden = sys !== "mac";
    page.querySelector(".dl-none").hidden = !!files.windows;
    document.querySelectorAll("[data-file]").forEach(function (row) {
      var f = files[row.dataset.file];
      row.hidden = !f;
      if (!f) return;
      var a = row.querySelector(".btn");
      a.href = D.base + f.name;
      a.setAttribute("aria-label", t("dl.btn") + ", " + t("dl." + row.dataset.file + ".t"));
      row.querySelector(".dl-size").textContent = size(f);
      row.querySelector(".dl-name").textContent = f.name;
      row.querySelector(".dl-sha").textContent = f.sha256;
    });
    if (files.linux) {
      var dir = files.linux.name.replace(/\.tar\.gz$/, "");
      document.querySelector(".dl-cmd").textContent = "tar xzf " + files.linux.name + "\ncd " + dir + "\nsudo ./install.sh";
    }
  }

  // ---------------------------------------------------------------- hero demo (home page only)
  var demo = {
    industry: "inspection", step: 0, timer: null, paused: reduceMotion,
    phone: document.querySelector(".phone"),
    b1: document.querySelector(".b1"), b2: document.querySelector(".b2"),
    call: document.querySelector(".call"), sender: document.querySelector(".sender"),
    callFrom: document.querySelector(".call-from"), clock: document.querySelector(".clock"),
    steps: document.querySelectorAll(".steps li"), chips: document.querySelectorAll("[data-ind]"),
    pause: document.querySelector(".pause")
  };
  var CLOCKS = ["09:00", "09:30", "10:00"];

  function renderIndustry(keepStep) {
    if (!demo.phone) return;
    var k = demo.industry;
    demo.sender.textContent = t("msg." + k + ".from");
    demo.callFrom.textContent = t("msg." + k + ".from");
    fillMessage(demo.b1, t("msg." + k + ".1"));
    fillMessage(demo.b2, t("msg." + k + ".2"));
    demo.chips.forEach(function (c) {
      var on = c.dataset.ind === k;
      c.setAttribute("aria-selected", String(on));
      c.tabIndex = on ? 0 : -1;
    });
    if (!keepStep) demo.step = 0;
    showStep(demo.paused ? 3 : demo.step);
  }

  // Plate numbers, references, dates and times stay left-to-right and on one line: broken over two
  // lines inside Arabic text, their parts would appear in the wrong order.
  function fillMessage(el, text) {
    el.textContent = "";
    text.split(/([0-9A-Za-z]+(?:[-\/:.][0-9A-Za-z]+)+)/).forEach(function (part, i) {
      if (i % 2 === 0) { el.appendChild(document.createTextNode(part)); return; }
      var ref = document.createElement("bdi");
      ref.dir = "ltr";
      ref.className = "ref";
      ref.textContent = part;
      el.appendChild(ref);
    });
  }

  // step 1: SMS a week before, step 2: SMS the day before, step 3: call the day before (the program's default schedule)
  function showStep(n) {
    demo.b1.classList.toggle("show", n >= 1);
    demo.b2.classList.toggle("show", n >= 2);
    demo.call.classList.toggle("show", n >= 3);
    demo.clock.textContent = CLOCKS[Math.max(0, n - 1)];
    demo.steps.forEach(function (li, i) { li.classList.toggle("on", i + 1 === n || (n === 0 && i === 0)); });
  }

  function tick() {
    demo.step += 1;
    if (demo.step > 3) {
      demo.step = 0;
      demo.industry = INDUSTRIES[(INDUSTRIES.indexOf(demo.industry) + 1) % INDUSTRIES.length];
      renderIndustry(true);
      schedule(700);
      return;
    }
    showStep(demo.step);
    schedule(demo.step === 3 ? 3800 : 2200);
  }

  function schedule(ms) {
    clearTimeout(demo.timer);
    if (!demo.paused) demo.timer = setTimeout(tick, ms);
  }

  function setPaused(p) {
    demo.paused = p;
    demo.pause.setAttribute("aria-pressed", String(p));
    updatePauseLabel();
    if (p) { clearTimeout(demo.timer); showStep(3); } else { demo.step = 0; showStep(0); schedule(600); }
  }

  function updatePauseLabel() {
    if (!demo.phone) return;
    var label = t(demo.paused ? "demo.play" : "demo.pause");
    demo.pause.querySelector(".sr").textContent = label;
    demo.pause.title = label;
  }

  demo.chips.forEach(function (c) {
    c.addEventListener("click", function () {
      demo.industry = c.dataset.ind;
      renderIndustry(false);
      if (demo.paused) showStep(3); else { showStep(0); schedule(400); }
    });
    c.addEventListener("keydown", function (e) {
      var i = INDUSTRIES.indexOf(c.dataset.ind), d = 0;
      var next = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      var prev = document.documentElement.dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      if (e.key === next) d = 1; else if (e.key === prev) d = -1; else return;
      e.preventDefault();
      var target = demo.chips[(i + d + INDUSTRIES.length) % INDUSTRIES.length];
      target.focus(); target.click();
    });
  });
  if (demo.pause) demo.pause.addEventListener("click", function () { setPaused(!demo.paused); });
  // stop the loop while the hero is off screen
  if (demo.phone && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) clearTimeout(demo.timer);
        else if (!demo.paused) schedule(800);
      });
    }).observe(demo.phone);
  }

  // floating WhatsApp button (phones, tablets): only once the hero's own buttons are off screen
  var fab = document.querySelector(".wa-fab"), heroCta = document.querySelector(".hero .cta-row");
  if (fab && !heroCta) fab.classList.add("on");   // .page-hero without buttons
  if (fab && heroCta) {
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function (en) { fab.classList.toggle("on", !en[0].isIntersecting); }).observe(heroCta);
    else fab.classList.add("on");
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      try { var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u); } catch (e) {}
      applyLanguage();
    });
  });

  applyLanguage();
  document.documentElement.classList.remove("lang-wait");   // set by i18n.js
  if (!demo.phone) return;
  if (!demo.paused) schedule(900);
  else demo.pause.setAttribute("aria-pressed", "true");
})();
