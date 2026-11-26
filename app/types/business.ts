// Структура данных организации (CONTEXT §2). Публичные данные карточки Яндекс.Карт.
export interface GeoPoint {
  lat: number
  lng: number
}

export interface Phone {
  /** Как показывать на сайте */
  display: string
  /** Для href tel: и wa.me */
  tel: string
  /** Только цифры, без «+» — для wa.me */
  raw: string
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
  value: number
  count: number
  reviewsCount: number
  /** Год награды «Хорошее место» */
  awardYear: number
}

export interface Links {
  yandexMaps: string
  whatsapp: string
  /** Ник в Telegram без «@» — TODO(заказчик), вопрос №3 (CONTEXT §11) */
  telegramHandle: string | null
}

export interface BusinessInfo {
  name: string
  masterName: string
  tagline: string
  phone: Phone
  address: Address
  hours: OpeningHours
  rating: Rating
  payment: string[]
  features: string[]
  links: Links
}
