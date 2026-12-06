<script setup lang="ts">
// Hero (CONTEXT §4): оффер + рейтинг + награда + CTA. Без v-reveal — это LCP-элемент.
// Mobile-first: кнопки в столбец на телефоне, категории 1→2→4 колонки.
import { serviceCategories } from '~/constants/services'

const business = useBusinessInfo()
const { telegramChat, bookMessage, maxChat, track } = useContacts()
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero__inner">
      <p class="hero__kicker">
        <span class="hero__kicker-line">Кабинет косметологии</span>
        <span class="hero__kicker-line">м. {{ business.address.metro }}</span>
      </p>

      <h1 class="hero__title">Ваш личный косметолог у&nbsp;дома</h1>

      <p class="hero__lead">
        Один мастер — {{ business.masterName }} — от записи до результата.
        Эстетическая косметология без инъекций и без боли.
      </p>

      <div class="hero__badges">
        <UBadge tone="accent">
          <UIcon name="star" :size="13" />
          {{ business.rating.value }} · {{ business.rating.count }} оценок на Яндекс.Картах
        </UBadge>
        <UBadge tone="gold">
          <UIcon name="award" :size="13" />
          «Хорошее место {{ business.rating.awardYear }}»
        </UBadge>
      </div>

      <div class="hero__actions">
        <UButton
          size="lg"
          :href="telegramChat(bookMessage())"
          target="_blank"
          rel="noopener"
          @click="track('click_book_telegram')"
        >
          <UIcon name="telegram" :size="18" />
          Записаться на приём
        </UButton>
        <UButton
          variant="outline"
          size="lg"
          :href="maxChat"
          target="_blank"
          rel="noopener"
          @click="track('click_book_max')"
        >
          <UIcon name="max" :size="18" />
          Написать в MAX
        </UButton>
      </div>

      <ul class="hero__categories">
        <li v-for="category in serviceCategories" :key="category.id" class="hero__category">
          <NuxtLink to="/uslugi" class="hero__category-link">
            <span class="hero__category-name">{{ category.name }}</span>
            <span class="hero__category-price">от {{ formatPrice(category.fromPrice) }} ₽</span>
            <span class="hero__category-count">
              {{ category.serviceSlugs.length }}
              {{ pluralizeRu(category.serviceSlugs.length, ['услуга', 'услуги', 'услуг']) }}
            </span>
          </NuxtLink>
        </li>
        <li class="hero__category hero__category--more">Подарочные сертификаты</li>
        <li class="hero__category hero__category--more">Уходы и удаление милиумов</li>
      </ul>
    </div>
  </section>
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
    padding-block: var(--space-6);
  }

  &__kicker {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    color: var(--c-accent-dark);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.95rem;
  }

  &__kicker-line + &__kicker-line::before {
    content: none;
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
    line-height: 1.7;
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-top: var(--space-5);
  }

  &__actions {
    display: grid;
    gap: var(--space-3);
    margin-top: var(--space-5);
  }

  &__categories {
    margin: var(--space-6) 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: 1fr;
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
  }

  &__category:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-card-hover);
  }

  &__category-link {
    display: flex;
    flex-direction: column;
    gap: 2px;
    color: inherit;
    text-decoration: none;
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

@media (min-width: 560px) {
  .hero__inner {
    padding-block: var(--space-7) var(--space-6);
  }

  .hero__kicker {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
  }

  .hero__kicker-line + .hero__kicker-line::before {
    content: '·';
    margin-right: 0.5rem;
  }

  .hero__actions {
    grid-template-columns: repeat(2, minmax(0, max-content));
    justify-content: start;
  }

  .hero__categories {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .hero__categories {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
