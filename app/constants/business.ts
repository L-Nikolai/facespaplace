import type { BusinessInfo } from '~/types/business'

/**
 * ⭐ Единый источник NAP-данных (CONTEXT §2, §9).
 * Адрес/телефон/часы должны совпадать байт-в-байт с Яндекс.Бизнесом, 2ГИС, Zoon.
 * Менять синхронно с карточкой на Картах (прайс обновлён мастером 2026-10-07).
 */
export const businessInfo: BusinessInfo = {
  name: 'FaceSpaPlace',
  masterName: 'Любовь',
  tagline: 'Ваш личный косметолог у дома',
  phone: {
    display: '+7 (953) 964-66-77',
    tel: '+79539646677',
    raw: '79539646677',
  },
  address: {
    city: 'Москва',
    street: 'ул. Ключевая, 24к1',
    district: 'ЮВАО, р-н Зябликово',
    metro: 'Алма-Атинская',
    metroDistanceM: 390,
    geo: { lat: 55.63098, lng: 37.763764 },
  },
  hours: {
    text: 'Ежедневно 10:00–20:00',
    opens: '10:00',
    closes: '20:00',
    days: [1, 2, 3, 4, 5, 6, 7],
  },
  rating: {
    value: 5.0,
    count: 99,
    reviewsCount: 91,
    awardYear: 2026,
  },
  payment: ['Наличные', 'Перевод'],
  features: [
    'Парковка, включая места для МГН',
    'Подарочные сертификаты',
    'Стерильность и одноразовые расходные материалы',
    'Мастер на связи после процедуры',
  ],
  links: {
    yandexMaps: 'https://yandex.ru/maps/org/facespaplace/155658698739/',
    whatsapp: 'https://wa.me/79539646677',
    telegramHandle: null,
  },
}
