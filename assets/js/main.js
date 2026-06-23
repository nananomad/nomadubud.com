/* NOMAD Restaurant — main.js
   Minimal progressive enhancement for v1. Keep JS light (see docs/03). */
(function () {
  "use strict";
  // Footer year
  var y = document.getElementById("year");
  if (y) { y.textContent = String(new Date().getFullYear()); }
})();
