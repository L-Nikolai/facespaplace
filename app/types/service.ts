// Услуги (CONTEXT §2 — полный прайс; правки заказчика 2026-12-14: 15 позиций).
export type ServiceCategoryId =
  | 'massazh-lica'
  | 'massazh-tela'
  | 'chistka-i-pilingi'
  | 'apparatnye'
  | 'brovi-i-resnicy'
  | 'dopolnitelno'

export interface Service {
  /** URL: /uslugi/[slug]/ */
  slug: string
  name: string
  category: ServiceCategoryId
  /** null — цена не фиксируется (например, сертификат с номиналом на выбор) */
  price: number | null
  /** В минутах; null — длительность индивидуальная */
  durationMin: number | null
  shortDescription: string
  seoTitle: string
  seoDescription: string
}

/** Индивидуальные блоки страницы услуги (тексты заказчика, 2026-12-14) */
export interface ServiceDetail {
  /** «Что входит» */
  includes: string[]
  /** «Кому подойдёт» */
  goodFor: string[]
  /** Фраза под таблицами */
  note?: string
  /** «Ощущения после» (массаж тела) */
  after?: string[]
}

export interface ServiceCategory {
  id: ServiceCategoryId
  name: string
  shortDescription: string
  /** Заполняется из services[] в services.ts — единый источник правды */
  serviceSlugs: string[]
  /** Минимальная цена в категории, ₽ */
  fromPrice: number
}
