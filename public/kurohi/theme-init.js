(function () {
  try {
    var s = localStorage.getItem("kurohi-portfolio-theme");
    var t = s === "Light" ? "light" : "dark";
    var r = document.documentElement;
    r.dataset.theme = t;
    r.classList.toggle("dark", t === "dark");
    r.style.colorScheme = t;
  } catch (_err) {
    // ignore storage errors
  }
})();
