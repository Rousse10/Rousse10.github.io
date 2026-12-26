(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var redirects = {
    "#madagascar": "madagascar/",
    "#discipline": "stack/",
    "#ai": "stack/",
    "#buys": "stack/#buys",
    "#articles": "articles/",
    "#ariary-crypto": "madagascar/#ramps"
  };
  var target = redirects[location.hash];
  if (target && document.body.hasAttribute("data-home")) {
    location.replace(target);
  }
})();
