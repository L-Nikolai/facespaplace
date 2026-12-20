<script setup lang="ts">
// Общий каркас: шапка + футер. Данные — только из constants/business.ts (NAP-консистентность, §9).
const business = useBusinessInfo()
const { telLink, telegramChat, bookMessage, maxChat, track } = useContacts()
const { bookClick } = useContactSheet()

const menuOpen = ref(false)

// Микроразметка организации на всех страницах (CONTEXT §9, JSON-LD MedicalClinic)
useSchemaOrg()
</script>

<template>
  <div class="page">
    <header class="site-header">
      <div class="container site-header__inner">
        <ULogo />

        <nav class="site-header__nav" aria-label="Основная навигация">
          <NuxtLink to="/uslugi">Услуги и цены</NuxtLink>
          <NuxtLink to="/o-mastere">Обо мне</NuxtLink>
          <NuxtLink to="/otzyvy">Отзывы</NuxtLink>
          <NuxtLink to="/kontakty">Контакты</NuxtLink>
        </nav>

        <div class="site-header__actions">
          <a class="site-header__phone" :href="telLink">
            {{ business.phone.display }}
          </a>
          <a
            class="site-header__phone-icon"
            :href="telLink"
            :aria-label="`Позвонить: ${business.phone.display}`"
            @click="track('click_call')"
          >
            <UIcon name="phone" :size="20" />
          </a>
          <UButton
            class="site-header__book"
            :href="telegramChat(bookMessage())"
            target="_blank"
            rel="noopener"
            @click="bookClick($event, 'click_book_telegram')"
          >
            Записаться
          </UButton>
          <button
            class="site-header__burger"
            type="button"
            aria-label="Открыть меню"
            @click="menuOpen = true"
          >
            <UIcon name="menu" :size="24" />
          </button>
        </div>
      </div>
    </header>

    <slot />

    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <ULogo theme="light" />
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

        <div class="site-footer__contacts">
          <p class="site-footer__title">Контакты</p>
          <p><a :href="telLink">{{ business.phone.display }}</a></p>
          <p>
            <a :href="`tel:${business.maxPhone.tel}`">{{ business.maxPhone.display }}</a>
            <span class="site-footer__muted"> · чат MAX</span>
          </p>
          <p class="site-footer__muted">{{ business.hours.text }}</p>
          <div class="site-footer__messengers">
            <a
              :href="telegramChat(bookMessage())"
              target="_blank"
              rel="noopener"
              @click="track('click_book_telegram')"
            >
              Telegram
            </a>
            <a :href="maxChat" target="_blank" rel="noopener" @click="track('click_book_max')">
              MAX
            </a>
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
      </div>
    </footer>

    <UBookingBar />

    <ContactSheet />

    <UMobileMenu :open="menuOpen" @close="menuOpen = false" />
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

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  &__phone {
    font-weight: 600;
    color: var(--c-accent-dark);
    text-decoration: none;
    font-variant-numeric: tabular-nums;
    transition: color var(--dur-fast) var(--ease-out);

    &:hover {
      color: var(--c-accent-deep);
    }
  }

  &__phone-icon {
    display: none;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    color: var(--c-accent-dark);
    transition: color var(--dur-fast) var(--ease-out);

    &:hover {
      color: var(--c-accent-deep);
    }
  }

  // Burger: навигация по страницам на мобиле (<900px, когда скрыт десктопный nav)
  &__burger {
    display: none;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    border: none;
    border-radius: var(--radius-m);
    background: transparent;
    color: var(--c-accent-dark);
    cursor: pointer;
    transition: background var(--dur-fast) var(--ease-out);

    &:hover {
      background: var(--c-accent-light);
    }
  }

  // На узких экранах (<480px) шапке не хватает места: логотип + телефон +
  // кнопка + бургер ≈ 445px. Кнопку убираем — запись остаётся в hero,
  // ленте записи внизу и мобильном меню.
  @media (max-width: 480px) {
    &__book {
      display: none;
    }
  }

  @media (max-width: 640px) {
    &__phone {
      display: none;
    }

    &__phone-icon {
      display: grid;
    }
  }

  @media (max-width: 899px) {
    &__burger {
      display: grid;
    }
  }

  @media (min-width: 900px) {
    &__nav {
      display: flex;
    }
  }
}

// Место под sticky UBookingBar на мобильных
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

  &__contacts a {
    color: var(--c-accent-light);
    font-variant-numeric: tabular-nums;
  }

  &__title {
    color: #fff;
    font-weight: 600;
    margin-bottom: var(--space-2);
  }

  &__muted {
    color: rgb(255 255 255 / 60%);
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
