<script setup lang="ts">
// Каталог услуг (CONTEXT §4): группировка по категориям, ссылки на страницы услуг.
import { services, serviceCategories } from '~/constants/services'

const business = useBusinessInfo()

useSeoMeta({
  title: 'Услуги и цены косметолога у м. Алма-Атинская — прайс | FaceSpaPlace',
  description:
    'Прайс кабинета FaceSpaPlace: чистка лица от 2 500 ₽, BioRePeel 3 900 ₽, хиромассаж 2 500 ₽, брови 1 350 ₽. Честные цены и длительность. Рейтинг 5.0 на Яндекс.Картах.',
  ogTitle: 'Услуги и цены — FaceSpaPlace',
  ogDescription:
    'Полный прайс кабинета косметологии у м. Алма-Атинская: 11 услуг с честными ценами без «стоимость от».',
})
</script>

<template>
  <main class="section">
    <div class="container">
      <header class="uslugi-head">
        <p class="section-kicker">Прайс</p>
        <h1>Услуги и цены</h1>
        <p class="uslugi-head__lead">
          {{ services.length }} услуг с честными ценами — без «стоимость от».
          Оплата: {{ business.payment.join(' или ') }}.
</p>
      </header>

      <section
        v-for="category in serviceCategories"
        :key="category.id"
        class="uslugi-group"
        :aria-labelledby="`group-${category.id}`"
      >
        <h2 :id="`group-${category.id}`" class="uslugi-group__title">{{ category.name }}</h2>
        <p class="uslugi-group__desc">{{ category.shortDescription }}</p>

        <ul class="uslugi-grid">
          <li v-for="service in services.filter(s => s.category === category.id)" :key="service.slug">
            <NuxtLink :to="`/uslugi/${service.slug}`" class="uslugi-card">
              <div class="uslugi-card__top">
                <span class="uslugi-card__name">{{ service.name }}</span>
                <UBadge v-if="service.durationMin" tone="accent">
                  <UIcon name="clock" :size="12" />
                  {{ formatDuration(service.durationMin) }}
                </UBadge>
              </div>
              <span class="uslugi-card__price">{{ formatPrice(service.price) }} ₽</span>
              <span v-if="service.marketAvg" class="uslugi-card__market">
                в Москве в среднем ~{{ formatPrice(service.marketAvg) }} ₽
              </span>
              <span class="uslugi-card__more">Подробнее →</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.uslugi-head {
  max-width: 640px;

  h1 {
    margin-top: var(--space-3);
    font-family: var(--font-heading);
    font-size: var(--fs-h1);
  }
}

.uslugi-head__lead {
  margin-top: var(--space-3);
  color: var(--c-text-muted);
  line-height: 1.7;
}

.uslugi-group {
  margin-top: var(--space-6);
}

.uslugi-group__title {
  font-family: var(--font-heading);
  font-size: var(--fs-h2);
}

.uslugi-group__desc {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
}

.uslugi-grid {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.uslugi-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  height: 100%;
  padding: var(--space-4);
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  text-decoration: none;
  transition:
    transform var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

.uslugi-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.uslugi-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

.uslugi-card__name {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
  color: var(--c-text);
  line-height: 1.25;
}

.uslugi-card__price {
  font-size: 1.35rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--c-accent-deep);
}

.uslugi-card__market {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.uslugi-card__more {
  margin-top: auto;
  color: var(--c-accent-dark);
  font-weight: 600;
  font-size: var(--fs-small);
}

@media (width >= 680px) {
  .uslugi-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (width >= 1080px) {
  .uslugi-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
