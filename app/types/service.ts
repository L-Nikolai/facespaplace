// Услуги (CONTEXT §2 — полный прайс с /prices/, 11 позиций).
export type ServiceCategoryId =
  | 'massazh-lica'
  | 'chistka-i-pilingi'
  | 'apparatnye'
  | 'brovi-i-resnicy'

export interface Service {
  /** URL: /uslugi/[slug]/ */
  slug: string
  name: string
  category: ServiceCategoryId
  price: number
  /** В минутах; null — уточнить у заказчика (TODO, CONTEXT §11.1) */
  durationMin: number | null
  /** Средняя цена по Москве (оценка DocDoc/агрегаторов) — якорь «у нас / в среднем» (CONTEXT §3.2) */
  marketAvg?: number
  shortDescription: string
  seoTitle: string
  seoDescription: string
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
