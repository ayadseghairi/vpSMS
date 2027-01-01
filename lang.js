// Every language has its own address: French at the root, Arabic in ar/, English in en/.
// From a French page, go to the language chosen earlier, or to Arabic when the browser is in Arabic.
// Old links with ?lang= still work.
(function () {
  var here = document.documentElement.lang, q = new URLSearchParams(location.search).get("lang"), saved, want = here;
  var ok = function (l) { return l === "ar" || l === "fr" || l === "en"; };
  try { if (ok(q)) localStorage.setItem("lang", q); saved = localStorage.getItem("lang"); } catch (e) {}
  if (ok(q)) want = q;
  else if (here === "fr") {
    if (ok(saved)) want = saved;
    else {
      var first = (navigator.languages || [navigator.language || ""]).map(function (l) { return String(l).slice(0, 2); }).filter(ok)[0];
      if (first === "ar") want = "ar";
    }
  }
  if (want === here) return;
  var file = location.pathname.split("/").pop();
  location.replace(((here === "fr" ? "" : "../") + (want === "fr" ? "" : want + "/") + file || "./") + location.hash);
})();
