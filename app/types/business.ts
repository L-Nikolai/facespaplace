// Структура данных организации (CONTEXT §2). Публичные данные карточки Яндекс.Карт.
export interface GeoPoint {
  lat: number
  lng: number
}

export interface Phone {
  /** Как показывать на сайте */
  display: string
  /** Для href tel: */
  tel: string
}

export interface Address {
  city: string
  street: string
  district: string
  metro: string
  /** Пешая доступность от метро, м */
  metroDistanceM: number
  geo: GeoPoint
}

export interface OpeningHours {
  text: string
  opens: string
  closes: string
  /** ISO-дни 1–7 (пн–вс) */
  days: number[]
}

export interface Rating {
  /**
   * Числа рейтинга обновляются автоматически: scripts/fetch-rating.mjs парсит
   * открытую карточку Яндекс.Карт в rating.generated.json (prebuild + еженедельный
   * cron в deploy.yml). Вручную — только год награды.
   */
  value: number
  count: number
  reviewsCount: number
  /** Год награды «Хорошее место» */
  awardYear: number
}

export interface Links {
  yandexMaps: string
  /** Секция отзывов карточки на Яндекс.Картах — для кнопки «Оставить отзыв» */
  yandexReviews: string
  /** Ник в Telegram без «@» (задача клиента, WEEEK 2026-12-06) */
  telegramHandle: string
  /** Ссылка-приглашение в чат MAX («Профиль → Пригласить друзей»); текст не предзаполняется */
  maxChat: string
}

export interface BusinessInfo {
  name: string
  masterName: string
  tagline: string
  /** Основной номер — NAP-совпадение с Яндекс.Картами, единственный телефон в JSON-LD */
  phone: Phone
  /** Второй номер — привязан к чату MAX; в JSON-LD и справочниках не используется */
  maxPhone: Phone
  address: Address
  hours: OpeningHours
  rating: Rating
  payment: string[]
  features: string[]
  links: Links
}
