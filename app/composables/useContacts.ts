import { businessInfo } from '~/constants/business'

/**
 * Прямая запись без форм и бекенда (CONTEXT §8, ред. 2026-12-06):
 * клик ведёт в чат Telegram (с предзаполнением текста через ?text=)
 * или MAX (простая ссылка, текст не предзаполняется), либо на звонок.
 * Данные пользователь сообщает сам в чате — сайт их не хранит.
 */
export type ContactGoal = AnalyticsGoal

export interface ContactLink {
  id: 'telegram' | 'max'
  /** Полная подпись кнопки: «Записаться в Telegram» */
  label: string
  /** Короткая подпись: «Telegram» — футер, sticky-бар */
  shortLabel: string
  href: string
  icon: 'telegram' | 'max'
  goal: ContactGoal
}

export function useContacts() {
  const business = businessInfo

  /** Основной номер: tel:+79539646677 (NAP, JSON-LD) */
  const telLink = `tel:${business.phone.tel}`

  /** Чат Telegram; message — предзаполнение первого сообщения (?text=…) */
  function telegramChat(message?: string): string {
    const base = `https://t.me/${business.links.telegramHandle}`
    return message ? `${base}?text=${encodeURIComponent(message)}` : base
  }

  /** Стандартный текст заявки: с услугой или без */
  function bookMessage(serviceName?: string): string {
    return serviceName
      ? `Здравствуйте! Хочу записаться на «${serviceName}»`
      : 'Здравствуйте! Хочу записаться на процедуру'
  }

  /** Чат MAX — обычная ссылка-приглашение */
  const maxChat = business.links.maxChat

  /** Пара кнопок записи: Telegram (primary) + MAX (outline) */
  const bookingLinks: ContactLink[] = [
    {
      id: 'telegram',
      label: 'Записаться в Telegram',
      shortLabel: 'Telegram',
      href: telegramChat(),
      icon: 'telegram',
      goal: 'click_book_telegram',
    },
    {
      id: 'max',
      label: 'Записаться в MAX',
      shortLabel: 'MAX',
      href: maxChat,
      icon: 'max',
      goal: 'click_book_max',
    },
  ]

  /** Трекинг кликов (dataLayer; ym reachGoal — Фаза 4) */
  function track(goal: ContactGoal): void {
    trackEvent(goal)
  }

  return { business, telLink, maxPhone: business.maxPhone, telegramChat, bookMessage, maxChat, bookingLinks, track }
}
