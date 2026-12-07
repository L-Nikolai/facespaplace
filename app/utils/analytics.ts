// Цели аналитики (CONTEXT §9): события уходят в dataLayer,
// в Фазе 4 подключим Яндекс.Метрику (ym reachGoal) на этот же хук.
export type AnalyticsGoal =
  | 'click_book_telegram'
  | 'click_book_max'
  | 'click_call'
  | 'contact_sheet_open'

export function trackEvent(goal: AnalyticsGoal): void {
  if (import.meta.client) {
    const w = window as unknown as { dataLayer?: unknown[] }
    w.dataLayer = w.dataLayer ?? []
    w.dataLayer.push({ event: goal })
  }
}
