(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector("nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("active");
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.textContent = isOpen ? "✕" : "☰";
    document.body.classList.toggle("nav-open", isOpen);
  });
})();
