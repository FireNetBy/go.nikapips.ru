(function () {
  "use strict";

  var config = window.NIKA_CONFIG || {};
  var counterId = String(config.metrikaCounterId || "").trim();
  var metrikaLoading = false;

  function initMetrika() {
    if (!counterId || metrikaLoading) return;
    metrikaLoading = true;

    window.ym =
      window.ym ||
      function () {
        (window.ym.a = window.ym.a || []).push(arguments);
      };
    window.ym.l = 1 * new Date();

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    script.onload = function () {
      window.ym(counterId, "init", {
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: false
      });
    };
    document.head.appendChild(script);
  }

  function trackGoal(name) {
    if (!counterId || typeof window.ym !== "function") return;
    window.ym(counterId, "reachGoal", name);
  }

  function setupGoals() {
    document.querySelectorAll("[data-goal]").forEach(function (element) {
      element.addEventListener("click", function () {
        trackGoal(element.getAttribute("data-goal"));
      });
    });
  }

  function setupSkinRotator() {
    var slides = document.querySelectorAll(".giveaway-slide");
    if (slides.length < 2) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var current = 0;
    window.setInterval(function () {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
    }, 2000);
  }

  initMetrika();
  setupGoals();
  setupSkinRotator();
})();
