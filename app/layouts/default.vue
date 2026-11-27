<script setup lang="ts">
// Общий каркас: шапка + футер. Данные — только из constants/business.ts (NAP-консистентность, §9).
const business = useBusinessInfo()
const { whatsappLink, telegramLink } = useBooking()
const { openBooking } = useBookingModal()

// Микроразметка организации на всех страницах (CONTEXT §9, JSON-LD MedicalClinic)
useSchemaOrg()
</script>

<template>
  <div class="page">
    <header class="site-header">
      <div class="container site-header__inner">
        <NuxtLink to="/" class="site-header__logo">
          Face<span class="site-header__logo-accent">Spa</span>Place
        </NuxtLink>

        <nav class="site-header__nav" aria-label="Основная навигация">
          <NuxtLink to="/#uslugi">Услуги</NuxtLink>
          <NuxtLink to="/#master">Обо мне</NuxtLink>
          <NuxtLink to="/#otzyvy">Отзывы</NuxtLink>
          <NuxtLink to="/#kontakty">Контакты</NuxtLink>
        </nav>

        <div class="site-header__actions">
          <a class="site-header__phone" :href="`tel:${business.phone.tel}`">
            {{ business.phone.display }}
          </a>
          <UButton @click="openBooking()">Записаться</UButton>
        </div>
      </div>
    </header>

    <slot />

    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <p class="site-footer__logo">Face<span>Spa</span>Place</p>
          <p class="site-footer__muted">
            Кабинет косметологии · {{ business.address.city }},
            {{ business.address.street }}
          </p>
        </div>

        <nav aria-label="Разделы сайта">
          <p class="site-footer__title">Разделы</p>
          <ul class="site-footer__nav">
            <li><NuxtLink to="/uslugi">Услуги и цены</NuxtLink></li>
            <li><NuxtLink to="/o-mastere">Обо мне</NuxtLink></li>
            <li><NuxtLink to="/otzyvy">Отзывы</NuxtLink></li>
            <li><NuxtLink to="/kontakty">Контакты</NuxtLink></li>
            <li>
              <NuxtLink to="/politika-konfidencialnosti">
                Политика конфиденциальности
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <p class="site-footer__title">Контакты</p>
          <p>{{ business.phone.display }}</p>
          <p class="site-footer__muted">{{ business.hours.text }}</p>
          <div class="site-footer__messengers">
            <a :href="whatsappLink" target="_blank" rel="noopener">WhatsApp*</a>
            <a v-if="telegramLink" :href="telegramLink" target="_blank" rel="noopener">Telegram</a>
            <a :href="business.links.yandexMaps" target="_blank" rel="noopener">Яндекс.Карты</a>
          </div>
        </div>

        <div>
          <p class="site-footer__title">Адрес</p>
          <p>{{ business.address.city }}, {{ business.address.street }}</p>
          <p class="site-footer__muted">
            м. {{ business.address.metro }} · {{ business.address.metroDistanceM }} м
          </p>
          <p class="site-footer__muted">Оплата: {{ business.payment.join(', ') }}</p>
        </div>
      </div>

      <div class="container site-footer__bottom">
        <p>© {{ new Date().getFullYear() }} FaceSpaPlace</p>
        <p class="site-footer__muted">
          Имеются противопоказания — необходима консультация специалиста
        </p>
        <p class="site-footer__meta">
          WhatsApp* принадлежит компании Meta Platforms Inc., признанной экстремистской
          организацией, деятельность которой запрещена на территории Российской Федерации.
        </p>
      </div>
    </footer>

    <BookingBar />

    <BookingDialog />
  </div>
</template>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: color-mix(in srgb, var(--c-surface) 92%, transparent);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--c-border);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding-block: var(--space-3);
  }

  &__nav {
    display: none;
    gap: var(--space-4);

    a {
      color: var(--c-text);
      text-decoration: none;
      font-weight: 500;
      font-size: var(--fs-small);
      transition: color var(--dur-fast) var(--ease-out);

      &:hover {
        color: var(--c-accent-dark);
      }
    }
  }

  &__logo {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--c-text);
    text-decoration: none;

    &-accent,
    span {
      color: var(--c-accent-dark);
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  &__phone {
    font-weight: 600;
    color: var(--c-text);
    text-decoration: none;
    font-variant-numeric: tabular-nums;
    transition: color var(--dur-fast) var(--ease-out);

    &:hover {
      color: var(--c-accent-dark);
    }
  }

  @media (max-width: 640px) {
    &__phone {
      display: none;
    }
  }

  @media (min-width: 900px) {
    &__nav {
      display: flex;
    }
  }
}

// Место под sticky BookingBar на мобильных
.page {
  @media (max-width: 767px) {
    padding-bottom: calc(76px + env(safe-area-inset-bottom));
  }
}

.site-footer {
  margin-top: var(--space-7);
  background: var(--c-accent-deep);
  color: rgb(255 255 255 / 85%);
  font-size: var(--fs-small);
  line-height: 1.7;

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-5);
    padding-block: var(--space-6);
  }

  &__nav {
    margin: var(--space-2) 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: var(--space-2);

    a {
      color: var(--c-accent-light);
      text-decoration: none;

      &:hover {
        color: #fff;
        text-decoration: underline;
      }
    }
  }

  &__logo {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    color: #fff;

    span {
      color: var(--c-accent-light);
    }
  }

  &__title {
    color: #fff;
    font-weight: 600;
    margin-bottom: var(--space-2);
  }

  &__muted {
    color: rgb(255 255 255 / 60%);
  }

  &__meta {
    color: rgb(255 255 255 / 45%);
    font-size: 0.75rem;
    line-height: 1.6;
    margin-top: var(--space-2);
  }

  &__messengers {
    display: flex;
    gap: var(--space-3);
    margin-top: var(--space-2);

    a {
      color: var(--c-accent-light);
    }
  }

  &__bottom {
    display: flex;
    justify-content: space-between;
    gap: var(--space-3);
    padding-block: var(--space-3);
    border-top: 1px solid rgb(255 255 255 / 12%);
  }

  @media (width >= 680px) {
    &__grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (width >= 1080px) {
    &__grid {
      grid-template-columns: 1.2fr 0.9fr 1fr 1fr;
    }
  }

  @media (max-width: 768px) {
    &__bottom {
      flex-direction: column;
    }
  }
}
</style>
