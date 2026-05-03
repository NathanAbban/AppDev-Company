(function () {
  "use strict";

  var navbar = document.querySelector(".navbar");

  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = this.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var navHeight = navbar ? navbar.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
        window.scrollTo({ top: top, behavior: "smooth" });
        var bsCollapse = document.querySelector(".navbar-collapse.show");
        if (bsCollapse && typeof bootstrap !== "undefined") {
          var collapse = bootstrap.Collapse.getInstance(bsCollapse);
          if (collapse) collapse.hide();
        }
      }
    });
  });

  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending…";
      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = original;
        var toastEl = document.getElementById("formToast");
        if (toastEl && typeof bootstrap !== "undefined") {
          var toast = new bootstrap.Toast(toastEl);
          toast.show();
        } else {
          alert("Thank you. We will respond shortly.");
        }
        form.reset();
      }, 600);
    });
  }
})();
