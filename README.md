# FaceSpaPlace — сайт кабинета косметологии

Коробочное решение: Nuxt 4 SSG (`nuxt generate`) → статика в nginx внутри Docker.
Контекст проекта, анализ рынка и план: **[CONTEXT.md](./CONTEXT.md)**.

## Быстрый старт

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Коробка (Docker)

```bash
docker compose up -d --build   # http://localhost:8080
docker compose down
```

Multi-stage: `node:22-alpine` (сборка `nuxt generate`) → `nginx:1.27-alpine` (non-root, порт 8080).
TLS терминируется на хостинге/прокси перед контейнером.

## Скрипты

| Команда | Что делает |
|---|---|
| `pnpm dev` | дев-сервер :3000 |
| `pnpm build` | SSG-сборка (`.output/public`) |
| `pnpm preview` | превью прод-сборки |
| `pnpm lint` | ESLint + Stylelint |
| `pnpm typecheck` | vue-tsc по проекту |

## Структура (CONTEXT §7, без FSD)

```
app/
├── assets/styles/     # SCSS: tokens → палитра/типографика, base → reset/утилиты
├── components/ui/     # примитивы дизайн-системы: UButton, UBadge
├── composables/       # useBusinessInfo, useContacts (чаты Telegram/MAX + tel), useSchemaOrg
├── constants/         # business.ts (NAP), services.ts (11 услуг), reviews.ts (8 отзывов)
├── layouts/default.vue
├── pages/             # / — остальные страницы в Фазах 1–2
└── types/             # BusinessInfo, Service, Review
nginx/nginx.conf       # SSG pretty-URLs, gzip, immutable-кэш
Dockerfile, docker-compose.yml, .github/workflows/ci.yml
```

## Данные организации

Тексты/контакты/услуги — в `app/constants/` (единый источник NAP для сайта и JSON-LD).
Правки данных — синхронно с Яндекс.Бизнесом (NAP-консистентность, CONTEXT §9).

## TODO (CONTEXT §11 — вопросы заказчику)

- [ ] Подтвердить домен (плейсхолдер `facespaplace.ru`) и хостинг с Docker
- [ ] VK/соцсети для sameAs (ник Telegram и чат MAX подключены, `business.links`)
- [ ] Фото кабинета/мастера/до-после + длительности услуг без данных на Картах
- [ ] Лицензия (уточнить) и ФИО+ИНН самозанятой для блока доверия и политики (YMYL, CONTEXT §9/§11)
- [ ] DIKIDI/Яндекс Бронирование (вариант B записи, CONTEXT §8)
- [ ] Яндекс.Метрика ID и Вебмастер после выбора домена
