(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-btn");
    function icon() { btn.textContent = root.getAttribute("data-theme") === "light" ? "☾" : "☀"; }
    if (btn) {
      icon();
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        icon();
      });
    }
    var menu = document.querySelector(".menu-btn");
    if (menu) menu.addEventListener("click", function () {
      document.querySelector("nav.main").classList.toggle("open");
    });

    // Publication topic filters
    var filters = document.querySelectorAll(".filters button");
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        filters.forEach(function (x) { x.classList.remove("on"); });
        f.classList.add("on");
        var tag = f.getAttribute("data-tag");
        document.querySelectorAll(".pub").forEach(function (p) {
          var tags = (p.getAttribute("data-tags") || "").split(" ");
          p.classList.toggle("hidden", tag !== "all" && tags.indexOf(tag) === -1);
        });
        document.querySelectorAll(".year-group").forEach(function (g) {
          var visible = g.querySelectorAll(".pub:not(.hidden)").length;
          g.style.display = visible ? "" : "none";
        });
      });
    });
  });
})();
