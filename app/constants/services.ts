import type { Service, ServiceCategory } from "~/types/service";

/**
 * Прайс кабинета (CONTEXT §2; правки заказчицы 2026-12-14 — цены, длительности,
 * 4 новые услуги). durationMin: null — длительность индивидуальная.
 */
export const services: Service[] = [
  {
    slug: "kombinirovannaya-chistka-lica",
    name: "Комбинированная чистка лица",
    category: "chistka-i-pilingi",
    price: 3500,
    durationMin: 90,
    shortDescription:
      "Сочетание механической и аппаратной чистки: глубокое очищение пор без травмирования кожи, стерильно, с рекомендациями по домашнему уходу.",
    seoTitle:
      "Комбинированная чистка лица в Москве — цена 3 500 ₽ | FaceSpaPlace",
    seoDescription:
      "Комбинированная чистка лица у м. Алма-Атинская — 1,5 часа, 3 500 ₽. Мастер Любовь, рейтинг 5.0. Запись в Telegram или MAX.",
  },
  {
    slug: "ultrazvukovaya-chistka-lica",
    name: "Ультразвуковая чистка лица",
    category: "chistka-i-pilingi",
    price: 2500,
    durationMin: 60,
    shortDescription:
      "Отшелушивание рогового слоя и глубокое очищение ультразвуком: без боли и реабилитации, кожа свежая уже на следующий день.",
    seoTitle:
      "Ультразвуковая чистка лица — 2 500 ₽, м. Алма-Атинская | FaceSpaPlace",
    seoDescription:
      "УЗ-чистка лица 60 минут — 2 500 ₽. Без покраснений на следующий день. Кабинет у м. Алма-Атинская, рейтинг 5.0 на Яндекс.Картах.",
  },
  {
    slug: "dvuhfaznyy-piling-biorepeel",
    name: "Двухфазный пилинг BioRePeel (Италия)",
    category: "chistka-i-pilingi",
    price: 3900,
    durationMin: 30,
    shortDescription:
      "BioRePeel — двухфазный пилинг итальянского производства: глубокое отшелушивание и биоревитализация без шелушения — процедура «выходного дня».",
    seoTitle: "Двухфазный пилинг BioRePeel (Италия) — 3 900 ₽ | FaceSpaPlace",
    seoDescription:
      "BioRePeel (Биорепил) — двухфазный химический пилинг из Италии: глубокое отшелушивание и биоревитализация без выраженного шелушения. 30 минут, 3 900 ₽, м. Алма-Атинская.",
  },
  {
    slug: "let-piling-dlya-glaz",
    name: "LET-пилинг для глаз",
    category: "chistka-i-pilingi",
    price: 2000,
    durationMin: 30,
    shortDescription:
      "Деликатное обновление кожи вокруг глаз: без шелушения и травм — более гладкая, свежая кожа, меньше следов усталости.",
    seoTitle: "LET-пилинг для глаз — 2 000 ₽ | FaceSpaPlace",
    seoDescription:
      "LET-пилинг для глаз — 2 000 ₽: деликатное обновление тонкой кожи век, меньше мелких морщинок и следов усталости. 30 минут, м. Алма-Атинская.",
  },
  {
    slug: "piling-peach-peel",
    name: "Пилинг Peach Peel",
    category: "chistka-i-pilingi",
    price: 3500,
    durationMin: 30,
    shortDescription:
      "Мягкий пилинг нового поколения для сияния и ровного тона кожи, подходит для первого знакомства с пилингами.",
    seoTitle: "Пилинг Peach Peel — 3 500 ₽ у м. Алма-Атинская | FaceSpaPlace",
    seoDescription:
      "Мягкий пилинг Peach Peel — 3 500 ₽. Ровный тон и сияние кожи без реабилитации. Запись в Telegram или MAX.",
  },
  {
    slug: "karboksiterapiya",
    name: "Карбокситерапия",
    category: "apparatnye",
    price: 3500,
    durationMin: 60,
    shortDescription:
      "Неинвазивная карбокситерапия: насыщение кожи CO₂ без инъекций — микроциркуляция, кислород и выработка коллагена.",
    seoTitle: "Карбокситерапия лица — 3 500 ₽, без инъекций | FaceSpaPlace",
    seoDescription:
      "Неинвазивная карбокситерапия — 3 500 ₽, 60 минут: CO₂-гель запускает обновление кожи без инъекций и реабилитации. м. Алма-Атинская.",
  },
  {
    slug: "frakcionnaya-mezoterapiya-dermapen",
    name: "Фракционная мезотерапия (DermaPen)",
    category: "apparatnye",
    price: 3900,
    durationMin: 45,
    shortDescription:
      "Аппаратная фракционная мезотерапия DermaPen: микропроколы запускают регенерацию, мезококтейль усиливает эффект.",
    seoTitle: "Фракционная мезотерапия DermaPen — 3 900 ₽ | FaceSpaPlace",
    seoDescription:
      "Фракционная мезотерапия DermaPen — 3 900 ₽, сеанс около 45 минут: микропроколы с контролем глубины + мезококтейль. м. Алма-Атинская.",
  },
  {
    slug: "klassicheskiy-massazh-lica",
    name: "Классический массаж лица",
    category: "massazh-lica",
    price: 1900,
    durationMin: 35,
    shortDescription:
      "Ручная техника: укрепляет мышечный каркас, улучшает лимфодренаж и возвращает коже свежий вид.",
    seoTitle:
      "Классический массаж лица — 1 900 ₽ у м. Алма-Атинская | FaceSpaPlace",
    seoDescription:
      "Классический массаж лица — 1 900 ₽, 35 минут: тонус, лимфодренаж, свежий вид кожи. Ручная техника, м. Алма-Атинская.",
  },
  {
    slug: "gemolimfodrenazhnyy-massazh-lica",
    name: "Гемолимфодренажный массаж лица",
    category: "massazh-lica",
    price: 2300,
    durationMin: 40,
    shortDescription:
      "Мягкая работа по лимфатическим путям: уходят отёки, микроциркуляция улучшается, контуры лица — чётче.",
    seoTitle: "Гемолимфодренажный массаж лица — 2 300 ₽ | FaceSpaPlace",
    seoDescription:
      "Гемолимфодренажный массаж лица — 2 300 ₽, 40 минут: уменьшение отёчности, свежесть после первого сеанса. м. Алма-Атинская.",
  },
  {
    slug: "hiromassazh-lica",
    name: "Хиромассаж лица",
    category: "massazh-lica",
    price: 2700,
    durationMin: 45,
    shortDescription:
      "Глубокая работа с мимическими спазмами: по отзывам, «спазмы лица снимаем полностью за 2–3 сеанса». Фаворит постоянных клиентов.",
    seoTitle: "Хиромассаж лица — 2 700 ₽ у м. Алма-Атинская | FaceSpaPlace",
    seoDescription:
      "Хиромассаж лица — 2 700 ₽, 45 минут: лифтинг-эффект и глубокое расслабление, снятие мимических спазмов. Рейтинг 5.0, запись в Telegram или MAX.",
  },
  {
    slug: "sensitivno-chuvstvennyy-massazh-tela",
    name: "Сенситивно-чувственный массаж тела",
    category: "massazh-tela",
    price: 5500,
    durationMin: 75,
    shortDescription:
      "Релакс-процедура для тела с тёплым маслом: перезагрузка нервной системы и час тишины для себя.",
    seoTitle: "Сенситивно-чувственный массаж тела — 5 500 ₽ | FaceSpaPlace",
    seoDescription:
      "Сенситивно-чувственный массаж тела — 5 500 ₽, 60–80 минут: тёплое масло, глубокое расслабление и покой. Кабинет у м. Алма-Атинская.",
  },
  {
    slug: "arhitektura-i-okrashivanie-brovey",
    name: "Архитектура и окрашивание бровей (хна/краска)",
    category: "brovi-i-resnicy",
    price: 1500,
    durationMin: null,
    shortDescription:
      "Процедура, в которой форма и цвет подбираются индивидуально под ваши черты лица: хна или краска.",
    seoTitle: "Архитектура и окрашивание бровей — 1 500 ₽ | FaceSpaPlace",
    seoDescription:
      "Архитектура бровей хной или краской — 1 500 ₽: форма и цвет индивидуально под черты лица. м. Алма-Атинская.",
  },
  {
    slug: "okrashivanie-resnic",
    name: "Окрашивание ресниц",
    category: "brovi-i-resnicy",
    price: 500,
    durationMin: null,
    shortDescription: "Выразительный взгляд без туши.",
    seoTitle: "Окрашивание ресниц — 500 ₽ | FaceSpaPlace",
    seoDescription:
      "Окрашивание ресниц — 500 ₽. Выразительный взгляд без туши. Кабинет косметологии у м. Алма-Атинская, рейтинг 5.0.",
  },
  {
    slug: "laminirovanie-brovey",
    name: "Ламинирование бровей",
    category: "brovi-i-resnicy",
    price: 2300,
    durationMin: 45,
    shortDescription: "Долговременная укладка до 4-8 недель",
    seoTitle: "Ламинирование бровей — 2300 ₽ | FaceSpaPlace",
    seoDescription:
      "Ламинирование бровей — 2300 ₽  Долговременная укладка до 4-8 недель Кабинет косметологии у м. Алма-Атинская, рейтинг 5.0.",
  },
  {
    slug: "podarochnyy-sertifikat",
    name: "Подарочный сертификат",
    category: "dopolnitelno",
    price: null,
    durationMin: null,
    shortDescription:
      "Сертификат на любую процедуру кабинета — номинал на ваш выбор, поможем с оформлением.",
    seoTitle:
      "Подарочный сертификат на косметологические услуги | FaceSpaPlace",
    seoDescription:
      "Подарочный сертификат FaceSpaPlace — на любую процедуру кабинета косметологии у м. Алма-Атинская. Номинал на ваш выбор.",
  },
  {
    slug: "personalnyy-podbor-kosmetiki",
    name: "Персональный подбор косметики Angiopharm",
    category: "dopolnitelno",
    price: 1000,
    durationMin: null,
    shortDescription:
      "Персональная стратегия ухода на научном подходе Angiopharm — вы перестанете покупать «вслепую».",
    seoTitle:
      "Персональный подбор косметики Angiopharm — 1 000 ₽ | FaceSpaPlace",
    seoDescription:
      "Персональный подбор косметики Angiopharm — 1 000 ₽: стратегия ухода, основанная на научном подходе. Кабинет у м. Алма-Атинская.",
  },
];

/**
 * Категории каталога. fromPrice/serviceSlugs считаются из services[] ниже,
 * чтобы данные не расходились.
 */
const categoryMeta: Omit<ServiceCategory, "serviceSlugs" | "fromPrice">[] = [
  {
    id: "massazh-lica",
    name: "Массаж лица",
    shortDescription:
      "Классический, гемолимфодренажный и хиромассаж — тонус, отёки, релакс.",
  },
  {
    id: "massazh-tela",
    name: "Массаж тела",
    shortDescription:
      "Сенситивно-чувственный релакс-массаж с тёплым маслом — перезагрузка.",
  },
  {
    id: "chistka-i-pilingi",
    name: "Чистка и пилинги",
    shortDescription:
      "Комбинированная и УЗ-чистка, BioRePeel, LET-пилинг глаз, Peach Peel.",
  },
  {
    id: "apparatnye",
    name: "Аппаратные процедуры",
    shortDescription:
      "Карбокситерапия и фракционная мезотерапия DermaPen — без инъекций.",
  },
  {
    id: "brovi-i-resnicy",
    name: "Брови и ресницы",
    shortDescription: "Архитектура, окрашивание хной/краской, ресницы.",
  },
  {
    id: "dopolnitelno",
    name: "Дополнительно",
    shortDescription:
      "Персональный подбор косметики Angiopharm и подарочные сертификаты.",
  },
];

/** Категории с агрегатами из services[] — единый источник правды. */
export const serviceCategories: ServiceCategory[] = categoryMeta.map((meta) => {
  const inCategory = services.filter((service) => service.category === meta.id);
  return {
    ...meta,
    serviceSlugs: inCategory.map((service) => service.slug),
    fromPrice: Math.min(
      ...inCategory.map((service) => service.price ?? Infinity),
    ),
  };
});
