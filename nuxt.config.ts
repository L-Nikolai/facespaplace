// FaceSpaPlace — Nuxt 4 SSG (CONTEXT.md §6): статика в nginx, SSR не используется.
// TODO(заказчик): подтвердить домен (вопрос №5, CONTEXT §11) — плейсхолдер facespaplace.ru.
// Демо на GitHub Pages собирается с env (см. .github/workflows/deploy.yml):
//   NUXT_PUBLIC_SITE_URL=https://<owner>.github.io/<repo>/
//   NUXT_APP_BASE_URL=/<repo>/
// site.url — ТОЛЬКО origin (без пути): модули sitemap/robots сами добавляют baseURL.
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL ?? 'https://facespaplace.ru').replace(/\/+$/, '')
const baseURL = process.env.NUXT_APP_BASE_URL ?? '/'
const sitemapUrl = `${siteUrl}${baseURL}sitemap.xml`

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxt/eslint'],

  site: {
    url: siteUrl,
    name: 'FaceSpaPlace',
  },

  robots: {
    // При baseURL ≠ '/' модуль robots отказывается генерировать robots.txt —
    // для демо на GitHub Pages отключаем (для краулеров демо некритично).
    ...(baseURL === '/' ? { sitemap: [sitemapUrl] } : { robotsTxt: false as const }),
  },

  sitemap: {
    // С baseURL корень пререндерится дважды ('/' и '/<baseURL>/') — исключаем вариант с префиксом
    exclude: baseURL === '/' ? [] : [baseURL.replace(/\/$/, ''), baseURL],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  // <UButton> вместо <UiUButton> — плоская регистрация (CONTEXT §7: components/ui)
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'ru' },
      meta: [
        {
          name: 'description',
          content:
            'Кабинет косметологии FaceSpaPlace у м. Алма-Атинская: чистка лица от 2 500 ₽, пилинг BioRePeel, хиромассаж. Рейтинг 5.0 на Яндекс.Картах — 99 оценок, «Хорошее место 2026». Запись в Telegram или MAX.',
        },
        { name: 'theme-color', content: '#4FB3A9' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
      ],
    },
  },

  css: [
    '@fontsource/cormorant-garamond/400.css',
    '@fontsource/cormorant-garamond/600.css',
    '@fontsource/cormorant-garamond/700.css',
    '@fontsource/manrope/400.css',
    '@fontsource/manrope/500.css',
    '@fontsource/manrope/600.css',
    '@fontsource/manrope/700.css',
    '~/assets/styles/main.scss',
  ],

  typescript: { strict: true },

  // Vue-флаги фичей: rolldown-vite в dev-SSR не инжектит их для внешнего vue-router
  // (иначе: "__VUE_OPTIONS_API__ is not defined" → 500 на дев-сервере).
  // noExternal заставляет бандлить vue-router в dev-SSR — define применяется.
  vite: {
    define: {
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    },
    ssr: {
      noExternal: ['vue-router'],
    },
  },

  eslint: { config: { stylistic: false } },
})
