// Цели аналитики (CONTEXT §9): сейчас события уходят в dataLayer,
// в Фазе 4 подключим Яндекс.Метрику (ym reachGoal) на этот же хук.
export type AnalyticsGoal =
  | 'booking_open'
  | 'booking_service'
  | 'booking_datetime'
  | 'booking_submit_whatsapp'
  | 'booking_submit_telegram'
  | 'booking_ics_download'

export function trackEvent(goal: AnalyticsGoal): void {
  if (import.meta.client) {
    const w = window as unknown as { dataLayer?: unknown[] }
    w.dataLayer = w.dataLayer ?? []
    w.dataLayer.push({ event: goal })
  }
}
