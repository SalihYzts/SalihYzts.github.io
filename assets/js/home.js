// Giriş sayfası: tema düğmesi ve e-posta kopyalama. JS kapalıyken sayfa eksiksiz okunur.
(function () {
  "use strict";
  var root = document.documentElement;
  document.querySelector("[data-theme-toggle]").addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  var b = document.querySelector("[data-copy]"), note = document.querySelector(".copy-note");
  b.addEventListener("click", function () {
    var fail = function () { note.textContent = b.dataset.fail; };
    if (!navigator.clipboard || !window.isSecureContext) return fail();
    navigator.clipboard.writeText(b.dataset.copy).then(function () { note.textContent = b.dataset.ok; }, fail);
  });
})();
