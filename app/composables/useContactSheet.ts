/**
 * Мобильный шит записи (задача клиента, 2026-12-07): кнопки «Записаться»
 * на ширинах < 768px открывают панель со способами записи (звонок/Telegram/MAX),
 * на десктопе клик проходит как обычная ссылка. Кнопки остаются <a href> —
 * статика и SEO не зависят от JS (прогрессивное улучшение).
 */

/** Совпадает с брейкпоинтом скрытия UBookingBar */
const MOBILE_QUERY = '(max-width: 767px)'

export function useContactSheet() {
  const isOpen = useState('contact-sheet-open', () => false)
  /** Имя услуги для предзаполнения заявки в Telegram (?text=…) */
  const serviceName = useState<string | null>('contact-sheet-service', () => null)

  function open(preselectService?: string) {
    serviceName.value = preselectService ?? null
    isOpen.value = true
    trackEvent('contact_sheet_open')
  }

  function close() {
    isOpen.value = false
  }

  /**
   * Обработчик клика по кнопкам записи: на мобиле перехватываем и открываем шит,
   * на десктопе ссылка работает как есть — трекаем цель перехода.
   */
  function bookClick(event: MouseEvent, goal: AnalyticsGoal, preselectService?: string): void {
    if (!import.meta.client) return
    if (window.matchMedia(MOBILE_QUERY).matches) {
      event.preventDefault()
      open(preselectService)
    } else {
      trackEvent(goal)
    }
  }

  return { isOpen, serviceName, open, close, bookClick }
}
