<script setup lang="ts">
// Услуги и цены (CONTEXT §4): фильтр-чипы, честные цены + рыночный якорь (CONTEXT §3.2).
// Mobile-first: список 1 колонка → 2 (планшет) → 3 (десктоп).
import { services, serviceCategories } from '~/constants/services'

const business = useBusinessInfo()
const { buildWhatsappLink } = useBooking()

const activeCategory = ref<string | null>(null)

const filteredServices = computed(() =>
  activeCategory.value
    ? services.filter((service) => service.category === activeCategory.value)
    : services,
)

function selectCategory(id: string | null) {
  activeCategory.value = id
}
</script>

<template>
  <section id="uslugi" class="section services">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="section-kicker">Прайс</p>
        <h2>Услуги и цены</h2>
        <p class="section-lead">
          Прозрачные цены без «стоимость от» и честная длительность процедур.
          Для сравнения указываем среднюю цену по Москве.
        </p>
      </div>

      <div v-reveal class="services__chips" role="group" aria-label="Фильтр по категориям">
        <button
          class="services__chip"
          type="button"
          :class="{ 'services__chip--active': activeCategory === null }"
          :aria-pressed="activeCategory === null"
          @click="selectCategory(null)"
        >
          Все
        </button>
        <button
          v-for="category in serviceCategories"
          :key="category.id"
          class="services__chip"
          type="button"
          :class="{ 'services__chip--active': activeCategory === category.id }"
          :aria-pressed="activeCategory === category.id"
          @click="selectCategory(category.id)"
        >
          {{ category.name }}
        </button>
      </div>

      <ul class="services__grid">
        <li
          v-for="service in filteredServices"
          :key="service.slug"
          v-reveal
          class="service-card"
        >
          <div class="service-card__top">
            <h3 class="service-card__name">{{ service.name }}</h3>
            <UBadge v-if="service.durationMin" tone="accent">
              <UIcon name="clock" :size="12" />
              {{ formatDuration(service.durationMin) }}
            </UBadge>
          </div>

          <p class="service-card__desc">{{ service.shortDescription }}</p>

          <div class="service-card__pricing">
            <span class="service-card__price">{{ formatPrice(service.price) }} ₽</span>
            <span v-if="service.marketAvg" class="service-card__market">
              в Москве в среднем ~{{ formatPrice(service.marketAvg) }} ₽
            </span>
          </div>

          <div class="service-card__footer">
            <UButton
              class="service-card__cta"
              variant="outline"
              :href="buildWhatsappLink({ serviceName: service.name })"
              target="_blank"
              rel="noopener"
            >
              <UIcon name="whatsapp" :size="16" />
              Записаться
            </UButton>
            <NuxtLink :to="`/uslugi/${service.slug}`" class="service-card__more">
              Подробнее →
            </NuxtLink>
          </div>
        </li>
      </ul>

      <p class="services__note">
        Оплата: {{ business.payment.join(' или ') }}. Полный прайс также в
        <a :href="business.links.yandexMaps" target="_blank" rel="noopener">
          карточке на Яндекс.Картах
        </a>
      </p>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.services {
  background: var(--c-surface);
}

.services__chips {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  padding-bottom: var(--space-2);
  scrollbar-width: none;
}

.services__chips::-webkit-scrollbar {
  display: none;
}

.services__chip {
  flex-shrink: 0;
  min-height: 44px;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: var(--c-bg);
  color: var(--c-text);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}

.services__chip:hover {
  border-color: var(--c-accent);
}

.services__chip--active {
  background: var(--c-accent-dark);
  border-color: var(--c-accent-dark);
  color: #fff;
}

.services__grid {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.services__note {
  margin-top: var(--space-4);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.service-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--c-bg);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  transition:
    transform var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.service-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

.service-card__name {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
  line-height: 1.25;
}

.service-card__desc {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.65;
}

.service-card__pricing {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.service-card__price {
  font-size: 1.35rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--c-accent-deep);
}

.service-card__market {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.service-card__footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.service-card__cta {
  align-self: flex-start;
}

.service-card__more {
  color: var(--c-accent-dark);
  font-weight: 600;
  font-size: var(--fs-small);
  text-decoration: none;
}

.service-card__more:hover {
  color: var(--c-accent-deep);
  text-decoration: underline;
}

@media (min-width: 680px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .services__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
