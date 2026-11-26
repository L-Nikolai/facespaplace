import type { Service, ServiceCategory } from '~/types/service'

/**
 * Полный прайс из карточки Яндекс.Карт /prices/ (обновлён мастером 2026-10-07).
 * durationMin: null — TODO(заказчик): уточнить длительности (CONTEXT §11.1).
 * marketAvg — оценочные якоря рынка (DocDoc/агрегаторы, CONTEXT §3.2).
 */
export const services: Service[] = [
  {
    slug: 'kombinirovannaya-chistka-lica',
    name: 'Комбинированная чистка лица',
    category: 'chistka-i-pilingi',
    price: 3500,
    durationMin: 120,
    marketAvg: 4300,
    shortDescription:
      'Сочетание механической и аппаратной чистки: глубокое очищение пор без травмирования кожи, стерильно, с рекомендациями по домашнему уходу.',
    seoTitle: 'Комбинированная чистка лица в Москве — цена 3 500 ₽ | FaceSpaPlace',
    seoDescription:
      'Комбинированная чистка лица у м. Алма-Атинская — 2 часа, 3 500 ₽ (в Москве в среднем ~4 300 ₽). Мастер Любовь, рейтинг 5.0. Запись в Telegram/WhatsApp.',
  },
  {
    slug: 'ultrazvukovaya-chistka-lica',
    name: 'Ультразвуковая чистка лица',
    category: 'chistka-i-pilingi',
    price: 2500,
    durationMin: 60,
    marketAvg: 3250,
    shortDescription:
      'Отшелушивание рогового слоя и глубокое очищение ультразвуком: без боли и реабилитации, кожа свежая уже на следующий день.',
    seoTitle: 'Ультразвуковая чистка лица — 2 500 ₽, м. Алма-Атинская | FaceSpaPlace',
    seoDescription:
      'УЗ-чистка лица 60 минут — 2 500 ₽. Без покраснений на следующий день. Кабинет у м. Алма-Атинская, рейтинг 5.0 на Яндекс.Картах.',
  },
  {
    slug: 'dvuhfaznyy-piling-biorepeel',
    name: 'Двухфазный пилинг BioRepeel',
    category: 'chistka-i-pilingi',
    price: 3900,
    durationMin: 40,
    marketAvg: 7150,
    shortDescription:
      'BioRePeelCl3 — инновационный двухфазный пилинг: очищение, обновление и лифтинг-эффект без реабилитации.',
    seoTitle: 'Пилинг BioRePeel (BioRePeelCl3) — 3 900 ₽ вместо ~7 150 ₽ | FaceSpaPlace',
    seoDescription:
      'Двухфазный пилинг BioRePeel у м. Алма-Атинская — 40 минут, 3 900 ₽. В Москве в среднем ~7 150 ₽. Без боли и реабилитации, рейтинг мастера 5.0.',
  },
  {
    slug: 'piling-peach-peel',
    name: 'Пилинг Peach Peel',
    category: 'chistka-i-pilingi',
    price: 3500,
    durationMin: null,
    marketAvg: 4500,
    shortDescription:
      'Мягкий пилинг нового поколения для сияния и ровного тона кожи, подходит для первого знакомства с пилингами.',
    seoTitle: 'Пилинг Peach Peel — 3 500 ₽ у м. Алма-Атинская | FaceSpaPlace',
    seoDescription:
      'Мягкий пилинг Peach Peel — 3 500 ₽ (в Москве в среднем ~4 500 ₽). Ровный тон и сияние кожи без реабилитации. Запись в Telegram/WhatsApp.',
  },
  {
    slug: 'karboksiterapiya',
    name: 'Карбокситерапия',
    category: 'apparatnye',
    price: 3300,
    durationMin: 60,
    marketAvg: 4500,
    shortDescription:
      'Неинвазивная карбокситерапия: омоложение углекислым газом — без боли, без риска, мгновенный результат.',
    seoTitle: 'Карбокситерапия лица — 3 300 ₽, безынъекционная | FaceSpaPlace',
    seoDescription:
      'Неинвазивная карбокситерапия лица — 60 минут, 3 300 ₽. Без боли и осложнений, мгновенный эффект. Кабинет косметологии у м. Алма-Атинская.',
  },
  {
    slug: 'frakcionnaya-mezoterapiya-dermapen',
    name: 'Фракционная мезотерапия (DermaPen)',
    category: 'apparatnye',
    price: 3900,
    durationMin: null,
    marketAvg: 5500,
    shortDescription:
      'Аппаратная фракционная мезотерапия DermaPen: стимуляция обновления кожи и усиление действия уходовых составов.',
    seoTitle: 'Фракционная мезотерапия DermaPen — 3 900 ₽ | FaceSpaPlace',
    seoDescription:
      'Фракционная мезотерапия DermaPen — 3 900 ₽ (в среднем по Москве ~5 500 ₽). Аппаратное омоложение у м. Алма-Атинская, рейтинг 5.0.',
  },
  {
    slug: 'klassicheskiy-massazh-lica',
    name: 'Классический массаж лица',
    category: 'massazh-lica',
    price: 1700,
    durationMin: null,
    marketAvg: 3000,
    shortDescription:
      'Базовый уходовый массаж: тонус, цвет лица и глубокое расслабление — «релаксация полная», по отзывам клиентов.',
    seoTitle: 'Классический массаж лица — 1 700 ₽ у м. Алма-Атинская | FaceSpaPlace',
    seoDescription:
      'Классический массаж лица — 1 700 ₽ (в Москве в среднем ~3 000 ₽). Тонус, цвет лица, глубокое расслабление. Рейтинг мастера 5.0.',
  },
  {
    slug: 'gemolimfodrenazhnyy-massazh-lica',
    name: 'Гемолимфодренажный массаж лица',
    category: 'massazh-lica',
    price: 2100,
    durationMin: null,
    marketAvg: 3500,
    shortDescription:
      'Работа с отёчностью и тусклым цветом лица: активация лимфотока, свежесть после первого сеанса.',
    seoTitle: 'Гемолимфодренажный массаж лица — 2 100 ₽ | FaceSpaPlace',
    seoDescription:
      'Гемолимфодренажный массаж лица — 2 100 ₽ вместо ~3 500 ₽. Уходят отёки, лицо свежее после первого сеанса. м. Алма-Атинская.',
  },
  {
    slug: 'hiromassazh-lica',
    name: 'Хиромассаж лица',
    category: 'massazh-lica',
    price: 2500,
    durationMin: null,
    marketAvg: 4250,
    shortDescription:
      'Глубокая работа с мимическими спазмами: по отзывам, «спазмы лица снимаем полностью за 2–3 сеанса». Фаворит постоянных клиентов.',
    seoTitle: 'Хиромассаж лица — 2 500 ₽ вместо ~4 250 ₽ | FaceSpaPlace',
    seoDescription:
      'Хиромассаж лица у м. Алма-Атинская — 2 500 ₽ (в Москве 3 500–5 000 ₽). Снимает мимические спазмы и отёчность. Рейтинг 5.0, запись в Telegram/WhatsApp.',
  },
  {
    slug: 'arhitektura-i-okrashivanie-brovey',
    name: 'Архитектура и окрашивание бровей (хна/краска)',
    category: 'brovi-i-resnicy',
    price: 1350,
    durationMin: null,
    marketAvg: 2000,
    shortDescription:
      'Форма и цвет под черты лица: хна или краска. По отзывам — «форма и цвет — всё идеально», «лучший мастер по бровям».',
    seoTitle: 'Архитектура и окрашивание бровей — 1 350 ₽ | FaceSpaPlace',
    seoDescription:
      'Архитектура бровей хной или краской — 1 350 ₽ (в среднем ~2 000 ₽). Форма и цвет идеально по чертам лица. м. Алма-Атинская.',
  },
  {
    slug: 'okrashivanie-resnic',
    name: 'Окрашивание ресниц',
    category: 'brovi-i-resnicy',
    price: 500,
    durationMin: null,
    marketAvg: 1000,
    shortDescription:
      'Выразительный взгляд без туши: аккуратное окрашивание ресниц, часто в паре с архитектурой бровей.',
    seoTitle: 'Окрашивание ресниц — 500 ₽ | FaceSpaPlace',
    seoDescription:
      'Окрашивание ресниц — 500 ₽. Выразительный взгляд без туши. Кабинет косметологии у м. Алма-Атинская, рейтинг 5.0.',
  },
]

/**
 * Категории каталога. fromPrice/serviceSlugs считаются из services[] ниже,
 * чтобы данные не расходились.
 */
const categoryMeta: Omit<ServiceCategory, 'serviceSlugs' | 'fromPrice'>[] = [
  {
    id: 'massazh-lica',
    name: 'Массаж лица',
    shortDescription: 'Классический, гемолимфодренажный и хиромассаж — тонус, отёки, релакс.',
  },
  {
    id: 'chistka-i-pilingi',
    name: 'Чистка и пилинги',
    shortDescription: 'Комбинированная и УЗ-чистка, BioRePeel и Peach Peel.',
  },
  {
    id: 'apparatnye',
    name: 'Аппаратные процедуры',
    shortDescription: 'Карбокситерапия и фракционная мезотерапия DermaPen — без инъекций.',
  },
  {
    id: 'brovi-i-resnicy',
    name: 'Брови и ресницы',
    shortDescription: 'Архитектура, окрашивание хной/краской, ресницы.',
  },
]

/** Категории с агрегатами из services[] — единый источник правды. */
export const serviceCategories: ServiceCategory[] = categoryMeta.map((meta) => {
  const inCategory = services.filter((service) => service.category === meta.id)
  return {
    ...meta,
    serviceSlugs: inCategory.map((service) => service.slug),
    fromPrice: Math.min(...inCategory.map((service) => service.price)),
  }
})
