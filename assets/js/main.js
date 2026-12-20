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

  function getSchedule(now) {
    var weekday = config.schedule.weekdayUtc;
    var startHour = config.schedule.startHourUtc;
    var endHour = config.schedule.endHourUtc;

    var start = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        startHour,
        0,
        0,
        0
      )
    );
    var daysAhead = (weekday - now.getUTCDay() + 7) % 7;
    start = new Date(start.getTime() + daysAhead * 86400000);

    var end = new Date(start.getTime() + (endHour - startHour) * 3600000);
    var isLiveSlot = now >= start && now < end;

    if (now >= end) {
      start = new Date(start.getTime() + 7 * 86400000);
      end = new Date(end.getTime() + 7 * 86400000);
    }

    return { start: start, end: end, isLiveSlot: isLiveSlot };
  }

  function formatMskDate(date) {
    try {
      return new Intl.DateTimeFormat("ru-RU", {
        timeZone: "Europe/Moscow",
        day: "numeric",
        month: "long"
      }).format(date);
    } catch (error) {
      return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
    }
  }

  function updateSchedule() {
    var now = new Date();
    var schedule = getSchedule(now);
    var date = formatMskDate(schedule.start);
    var status = schedule.isLiveSlot
      ? "Сейчас по расписанию — время эфира"
      : "Ближайший эфир по расписанию — " + date + ", 18:00 МСК";

    document.querySelectorAll("[data-stream-status]").forEach(function (element) {
      element.textContent = status;
    });
  }

  setupGoals();
  setupConsent();
  updateSchedule();
  window.setInterval(updateSchedule, 60000);
})();
