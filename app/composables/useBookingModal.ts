/**
 * Глобальное состояние диалога записи (CONTEXT §8, вариант A).
 * openBooking(slug) — открыть с предвыбранной услугой; slug=null — с шага 1.
 */
export function useBookingModal() {
  const isOpen = useState('booking-open', () => false)
  const serviceSlug = useState<string | null>('booking-service', () => null)

  function openBooking(slug: string | null = null) {
    serviceSlug.value = slug
    isOpen.value = true
    trackEvent('booking_open')
  }

  function closeBooking() {
    isOpen.value = false
  }

  return { isOpen, serviceSlug, openBooking, closeBooking }
}
