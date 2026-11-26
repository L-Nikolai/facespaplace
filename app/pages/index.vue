<script setup lang="ts">
// Главная (Фаза 0: hero-каркас; полный контент блоков — Фаза 1, CONTEXT §10)
import { serviceCategories } from '~/constants/services'

const business = useBusinessInfo()
const { whatsappLink } = useBooking()

function servicesLabel(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return 'услуга'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'услуги'
  return 'услуг'
}

useSeoMeta({
  title: 'FaceSpaPlace — косметолог у м. Алма-Атинская: чистка лица, BioRePeel, хиромассаж',
  description:
    'Кабинет косметологии в 5 минутах от м. Алма-Атинская. Чистка лица от 2 500 ₽, пилинг BioRePeel 3 900 ₽ (в Москве в среднем ~7 150 ₽). Рейтинг 5.0 — 99 оценок, «Хорошее место 2026». Запись в Telegram/WhatsApp.',
  ogTitle: 'FaceSpaPlace — ваш личный косметолог у дома',
  ogDescription:
    'Чистка лица, пилинги, массаж лица и брови. Рейтинг 5.0 на Яндекс.Картах, награда «Хорошее место 2026».',
})
</script>

<template>
  <main>
    <section class="hero">
      <div class="container hero__inner">
        <p class="hero__kicker">
          Кабинет косметологии · м. {{ business.address.metro }}
        </p>

        <h1 class="hero__title">Ваш личный косметолог у дома</h1>

        <p class="hero__lead">
          Один мастер — {{ business.masterName }} — от записи до результата.
          Эстетическая косметология без инъекций и без боли.
        </p>

        <div class="hero__badges">
          <UBadge tone="accent">
            ★ {{ business.rating.value }} · {{ business.rating.count }} оценок на Яндекс.Картах
          </UBadge>
          <UBadge tone="gold">«Хорошее место {{ business.rating.awardYear }}»</UBadge>
        </div>

        <div class="hero__actions">
          <UButton size="lg" :href="`tel:${business.phone.tel}`">Записаться по телефону</UButton>
          <UButton
            v-if="whatsappLink"
            variant="outline"
            size="lg"
            :href="whatsappLink"
            target="_blank"
            rel="noopener"
          >
            Написать в WhatsApp
          </UButton>
        </div>

        <ul class="hero__categories">
          <li v-for="category in serviceCategories" :key="category.id" class="hero__category">
            <span class="hero__category-name">{{ category.name }}</span>
            <span class="hero__category-price">от {{ category.fromPrice }} ₽</span>
            <span class="hero__category-count">
              {{ category.serviceSlugs.length }} {{ servicesLabel(category.serviceSlugs.length) }}
            </span>
          </li>
          <li class="hero__category hero__category--more">Подарочные сертификаты</li>
          <li class="hero__category hero__category--more">Уходы и удаление милиумов</li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.hero {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(60% 80% at 85% 10%, rgb(79 179 169 / 12%), transparent 60%),
    radial-gradient(50% 60% at 5% 90%, rgb(201 169 110 / 8%), transparent 60%),
    var(--c-bg);

  &__inner {
    padding-block: var(--space-7) var(--space-6);
  }

  &__kicker {
    color: var(--c-accent-dark);
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-size: var(--fs-small);
  }

  &__title {
    margin-top: var(--space-3);
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: var(--fs-h1);
    line-height: 1.12;
  }

  &__lead {
    margin-top: var(--space-4);
    max-width: 34rem;
    color: var(--c-text-muted);
    font-size: var(--fs-body);
    line-height: 1.7;
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-top: var(--space-5);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-5);
  }

  &__categories {
    margin: var(--space-6) 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: var(--space-3);
  }

  &__category {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--space-3) var(--space-4);
    background: var(--c-surface);
    border: 1px solid var(--c-border);
    border-radius: var(--radius-m);
    box-shadow: var(--shadow-card);
    transition:
      transform var(--dur-fast) var(--ease-out),
      box-shadow var(--dur-fast) var(--ease-out);

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card-hover);
    }
  }

  &__category-name {
    font-weight: 600;
  }

  &__category-price {
    color: var(--c-accent-dark);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__category-count {
    color: var(--c-text-muted);
    font-size: var(--fs-small);
  }

  &__category--more {
    justify-content: center;
    color: var(--c-text-muted);
    font-size: var(--fs-small);
  }
}
</style>
