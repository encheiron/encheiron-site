// Fola Labs — shared site behavior

// Sticky nav background on scroll
(function () {
  var nav = document.getElementById("site-nav");
  if (!nav) return;
  function onScroll() {
    if (window.scrollY > 12) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

// Mobile menu toggle
(function () {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", function () {
    var isOpen = menu.classList.toggle("flex");
    menu.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", menu.classList.contains("hidden") ? "false" : "true");
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.add("hidden");
      menu.classList.remove("flex");
    });
  });
})();

// Active nav link based on current page
(function () {
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-link]").forEach(function (link) {
    var target = link.getAttribute("data-nav-link");
    if (target === path) {
      link.classList.add("active");
    }
  });
})();

// Animated stat counters
(function () {
  var counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute("data-count-to"));
        var suffix = el.getAttribute("data-suffix") || "";
        var duration = 1200;
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var value = Math.floor(eased * target);
          el.textContent = value + suffix;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target + suffix;
          }
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach(function (el) {
    observer.observe(el);
  });
})();

// Contact form (static demo — no backend wired up)
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var button = document.getElementById("contact-submit");
    var success = document.getElementById("contact-success");
    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    setTimeout(function () {
      if (button) {
        button.textContent = "Message sent";
      }
      if (success) {
        success.classList.remove("hidden");
      }
      form.reset();
      setTimeout(function () {
        if (button) {
          button.disabled = false;
          button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg> Send Message';
      }
      }, 2200);
    }, 900);
  });
})();

// Set current year in footer
(function () {
  var el = document.getElementById("current-year");
  if (el) el.textContent = new Date().getFullYear();
})();
