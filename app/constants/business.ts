import type { BusinessInfo } from "~/types/business";
import ratingGenerated from "./rating.generated.json";

/**
 * ⭐ Единый источник NAP-данных (CONTEXT §2, §9).
 * Адрес/телефон/часы должны совпадать байт-в-байт с Яндекс.Бизнесом, 2ГИС, Zoon.
 * Менять синхронно с карточкой на Картах (прайс обновлён мастером 2026-10-07).
 * maxPhone в NAP не участвует: второй номер — чат MAX (задача клиента, WEEEK 2026-12-06).
 */
export const businessInfo: BusinessInfo = {
  name: "FaceSpaPlace",
  masterName: "Любовь",
  tagline: "Ваш личный косметолог у дома",
  phone: {
    display: "+7 (953) 964-66-77",
    tel: "+79539646677",
  },
  maxPhone: {
    display: "+7 (985) 350-33-85",
    tel: "+79853503385",
  },
  address: {
    city: "Москва",
    street: "ул. Ключевая, 24к1",
    district: "ЮВАО, р-н Братеево",
    metro: "Алма-Атинская",
    metroDistanceM: 390,
    geo: { lat: 55.63098, lng: 37.763764 },
  },
  hours: {
    text: "Ежедневно 10:00–20:00",
    opens: "10:00",
    closes: "20:00",
    days: [1, 2, 3, 4, 5, 6, 7],
  },
  // Числа рейтинга — из rating.generated.json: scripts/fetch-rating.mjs обновляет
  // их при каждой сборке (prebuild) и еженедельным cron (deploy.yml).
  // Вручную — только год награды «Хорошее место».
  rating: {
    value: ratingGenerated.value,
    count: ratingGenerated.count,
    reviewsCount: ratingGenerated.reviewsCount,
    awardYear: 2026,
  },
  payment: ["Наличные", "Перевод"],
  features: [
    "Парковка, включая места для МГН",
    "Подарочные сертификаты",
    "Стерильность и одноразовые расходные материалы",
    "Мастер на связи после процедуры",
  ],
  links: {
    yandexMaps: "https://yandex.ru/maps/org/facespaplace/155658698739/",
    yandexReviews:
      "https://yandex.ru/maps/org/facespaplace/155658698739/reviews/",
    telegramHandle: "cosmetolog_sidorova",
    maxChat:
      "https://max.ru/u/f9LHodD0cOKO3sVg849vXTPODBsNyPutxW-vQGG4sfIDt48I0QctLQEFYDU",
  },
};
