import { businessInfo } from '~/constants/business'

/**
 * Запись без бекенда (CONTEXT §8, вариант A):
 * заявка собирается на клиенте и уходит deep link'ом в мессенджер;
 * время подтверждает мастер. Спам-риск нулевой — форма ничего не шлёт на сервер.
 */

export interface BookingRequest {
  serviceName: string
  /** ISO-дата: 2026-11-28 */
  date?: string
  /** HH:mm */
  time?: string
  name?: string
  comment?: string
}

function formatHumanDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ]
  return `${day} ${months[month - 1]}`
}

function buildMessage(request: BookingRequest): string {
  const parts = [`Здравствуйте! Хочу записаться на «${request.serviceName}»`]
  if (request.date && request.time) {
    parts.push(`${formatHumanDate(request.date)} в ${request.time}`)
  } else if (request.date) {
    parts.push(formatHumanDate(request.date))
  }
  if (request.name) parts.push(`, ${request.name}`)
  if (request.comment) parts.push(`. ${request.comment}`)
  return parts.join(' ')
}

export function useBooking() {
  const business = businessInfo

  /** Слот валиден, если попадает в график 10:00–20:00 и не в прошлом. */
  function isSlotBookable(date: string, time: string): boolean {
    const [hours, minutes] = time.split(':').map(Number)
    if (hours === undefined || Number.isNaN(hours) || Number.isNaN(minutes)) return false
    const opens = Number.parseInt(business.hours.opens)
    const closes = Number.parseInt(business.hours.closes)
    if (hours < opens || hours >= closes) return false
    return new Date(`${date}T${time}:00`).getTime() > Date.now()
  }

  function buildTelegramLink(request: BookingRequest): string | null {
    const handle = business.links.telegramHandle
    if (!handle) return null
    return `https://t.me/${handle}?text=${encodeURIComponent(buildMessage(request))}`
  }

  function buildWhatsappLink(request: BookingRequest): string {
    return `${business.links.whatsapp}?text=${encodeURIComponent(buildMessage(request))}`
  }

  /** Ссылки без конкретной заявки — для кнопок в шапке/футере/hero. */
  const whatsappLink = buildWhatsappLink({ serviceName: 'процедуру' })
  const telegramLink = buildTelegramLink({ serviceName: 'процедуру' })

  /**
   * .ics на клиенте: «Добавить в календарь» после подтверждения времени.
   * Время плавающее (без Z) — событие в локальной зоне клиента (Москва, +3).
   */
  function buildIcs(request: BookingRequest): string {
    const pad = (value: number) => String(value).padStart(2, '0')
    const [year = 0, month = 0, day = 0] = (request.date ?? '').split('-').map(Number)
    const [hours = 10, minutes = 0] = (request.time ?? '10:00').split(':').map(Number)
    const dayPart = `${year}${pad(month)}${pad(day)}`
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//FaceSpaPlace//RU',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@facespaplace.ru`,
      `DTSTART:${dayPart}T${pad(hours)}${pad(minutes)}00`,
      `DTEND:${dayPart}T${pad(hours + 1)}${pad(minutes)}00`,
      `SUMMARY:FaceSpaPlace: ${request.serviceName}`,
      `LOCATION:${business.address.city}\\, ${business.address.street}`,
      `DESCRIPTION:Мастер ${business.masterName}. Тел. ${business.phone.display}\\nПосле процедуры мастер на связи.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ]
    return lines.join('\r\n')
  }

  /** Скачивание .ics без бекенда: Blob + программный клик. */
  function downloadIcs(request: BookingRequest): void {
    const blob = new Blob([buildIcs(request)], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'facespaplace.ics'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return {
    isSlotBookable,
    buildTelegramLink,
    buildWhatsappLink,
    whatsappLink,
    telegramLink,
    buildIcs,
    downloadIcs,
  }
}
