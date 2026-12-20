(function () {
  "use strict";

  var config = window.NIKA_CONFIG || {};
  var counterId = String(config.metrikaCounterId || "").trim();
  var consentKey = "np_analytics_consent_v1";
  var metrikaLoading = false;

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // The site remains usable when storage is blocked.
    }
  }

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

  function setupConsent() {
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;

    if (!counterId) {
      banner.hidden = true;
      return;
    }

    var consent = storageGet(consentKey);
    if (consent === "accepted") {
      initMetrika();
      return;
    }
    if (consent === "declined") {
      banner.hidden = true;
      return;
    }

    banner.hidden = false;

    var accept = document.getElementById("cookie-accept");
    var decline = document.getElementById("cookie-decline");

    if (accept) {
      accept.addEventListener("click", function () {
        storageSet(consentKey, "accepted");
        banner.hidden = true;
        initMetrika();
      });
    }

    if (decline) {
      decline.addEventListener("click", function () {
        storageSet(consentKey, "declined");
        banner.hidden = true;
      });
    }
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
    }, 4500);
  }

  setupGoals();
  setupConsent();
  setupSkinRotator();
})();
