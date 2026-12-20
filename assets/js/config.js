/*
 * Публичная конфигурация лендинга.
 * Никаких секретов здесь быть не должно: файл доступен всем посетителям.
 */
window.NIKA_CONFIG = Object.freeze({
  // Заполняется после создания счётчика в Яндекс Метрике.
  metrikaCounterId: "115229334",

  twitchUrl: "https://www.twitch.tv/nikapips",
  telegramUrl: "https://t.me/NikaPips",

  // Повторяющееся расписание Twitch: пятница, 18:00–02:00 МСК (UTC+3).
  schedule: {
    weekdayUtc: 5, // 5 = Friday
    startHourUtc: 15, // 15:00 UTC = 18:00 МСК
    endHourUtc: 23 // 23:00 UTC = 02:00 МСК следующего дня
  }
});
