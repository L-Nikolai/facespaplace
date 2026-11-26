// Форматирование для UI (автоимпорт Nuxt из app/utils).

const MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
] as const

/** «2026-07-30» → «30 июля 2026» */
export function formatDateRu(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return `${day} ${MONTHS_GEN[month - 1]} ${year}`
}

/** 120 → «2 ч», 60 → «1 ч», 40 → «40 мин», 90 → «1 ч 30 мин» */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} ч` : `${hours} ч ${rest} мин`
}

/** Русские формы: pluralizeRu(3, ['услуга', 'услуги', 'услуг']) → «услуги» */
export function pluralizeRu(
  count: number,
  forms: readonly [string, string, string],
): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1]
  return forms[2]
}

/** 3500 → «3 500» (локаль ru-RU) */
export function formatPrice(value: number): string {
  return value.toLocaleString('ru-RU')
}
