<script setup lang="ts">
// Услуги и цены (CONTEXT §4): фильтр-чипы, честные цены + рыночный якорь (CONTEXT §3.2).
// Mobile-first: список 1 колонка → 2 (планшет) → 3 (десктоп).
import { services, serviceCategories } from "~/constants/services";

const business = useBusinessInfo();
const { telegramChat, bookMessage } = useContacts();
const { bookClick } = useContactSheet();

const activeCategory = ref<string | null>(null);

const chipsEl = ref<HTMLElement | null>(null);
const chipsThumbEl = ref<HTMLElement | null>(null);
/** Чипы не влезают в ширину экрана → показываем fade и полоску-индикатор */
const chipsScrollable = ref(false);

/**
 * Индикатор скролла чипов (UX-задача клиента, 2026-12-07): тонкая полоска
 * подсказывает, что категорий больше, чем видно, и двигается при прокрутке.
 */
function updateChipsIndicator() {
  const chips = chipsEl.value;
  if (!chips) return;
  const overflow = chips.scrollWidth - chips.clientWidth;
  chipsScrollable.value = overflow > 8;
  if (!chipsScrollable.value) return;
  // Полоска появляется по v-if после этого тика — меряем в следующем кадре
  nextTick(() => {
    const thumb = chipsThumbEl.value;
    if (!thumb) return;
    const widthShare = Math.max(
      (chips.clientWidth / chips.scrollWidth) * 100,
      15,
    );
    const progress = overflow > 0 ? chips.scrollLeft / overflow : 0;
    thumb.style.width = `${widthShare}%`;
    thumb.style.marginLeft = `${progress * (100 - widthShare)}%`;
  });
}

onMounted(() => {
  updateChipsIndicator();
  chipsEl.value?.addEventListener("scroll", updateChipsIndicator, {
    passive: true,
  });
  window.addEventListener("resize", updateChipsIndicator, { passive: true });
});

onBeforeUnmount(() => {
  chipsEl.value?.removeEventListener("scroll", updateChipsIndicator);
  window.removeEventListener("resize", updateChipsIndicator);
});

const filteredServices = computed(() =>
  activeCategory.value
    ? services.filter((service) => service.category === activeCategory.value)
    : services,
);

function selectCategory(id: string | null) {
  activeCategory.value = id;
  // Подводим выбранный чип в видимую зону — понятно, что произошло
  nextTick(() => {
    chipsEl.value
      ?.querySelector<HTMLButtonElement>(".services__chip--active")
      ?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
  });
}
</script>

<template>
  <section id="uslugi" class="section services">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="section-kicker">Прайс</p>
        <h2>Услуги и цены</h2>
        <p class="section-lead">
          Индивидуальный подбор услуг на первой встрече. Расскажите о своих
          желаниях, а я предложу решение, которое подойдёт именно вам. Вместе
          составим план ухода и обсудим цены.
        </p>
      </div>

      <div
        v-reveal
        class="services__chips-wrap"
        :class="{ 'services__chips-wrap--scrollable': chipsScrollable }"
      >
        <div
          ref="chipsEl"
          class="services__chips"
          role="group"
          aria-label="Фильтр по категориям"
        >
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
            :class="{
              'services__chip--active': activeCategory === category.id,
            }"
            :aria-pressed="activeCategory === category.id"
            @click="selectCategory(category.id)"
          >
            {{ category.name }}
          </button>
        </div>
        <div
          v-if="chipsScrollable"
          class="services__chips-track"
          aria-hidden="true"
        >
          <span ref="chipsThumbEl" class="services__chips-thumb" />
        </div>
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
              {{ formatDuration(service.durationMin) }}
            </UBadge>
          </div>

          <div class="service-card__pricing">
            <span v-if="service.price != null" class="service-card__price">
              {{ formatPrice(service.price) }} ₽
            </span>
            <span v-else class="service-card__price">Номинал на ваш выбор</span>
          </div>

          <div class="service-card__footer">
            <UButton
              class="service-card__cta"
              variant="outline"
              :href="telegramChat(bookMessage(service.name))"
              target="_blank"
              rel="noopener"
              @click="bookClick($event, 'click_book_telegram', service.name)"
            >
              Записаться
            </UButton>
            <NuxtLink
              :to="`/uslugi/${service.slug}`"
              class="service-card__more"
              size="md"
            >
              Подробнее →
            </NuxtLink>
          </div>
        </li>
      </ul>

      <div
        v-if="!activeCategory || activeCategory === 'massazh-lica'"
        v-reveal
        class="services__courses"
      >
        <div class="services__courses-text">
          <h3 class="services__courses-title">Курсы массажа лица</h3>
          <p>
            Курс процедур эффективнее разовых визитов: результат накапливается,
            а кожа получает системный уход. Курс из 10 процедур — выгоднее на
            10–15%.
          </p>
        </div>
        <UButton
          :href="telegramChat(bookMessage('Курс массажа лица'))"
          target="_blank"
          rel="noopener"
          @click="bookClick($event, 'click_book_telegram', 'Курс массажа лица')"
        >
          Записаться на курс
        </UButton>
      </div>

      <p class="services__note">
        Оплата: {{ business.payment.join(" или ") }}. Полный прайс также в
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

.services__chips-wrap {
  position: relative;
}

// Правый fade — намёк, что категорий больше, чем видно
.services__chips-wrap--scrollable::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 48px;
  height: 44px;
  pointer-events: none;
  background: linear-gradient(to right, transparent, var(--c-surface));
}

.services__chips {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  padding-bottom: var(--space-2);
  scrollbar-width: none;
  scroll-snap-type: x proximity;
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
  scroll-snap-align: start;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}

.services__chips-track {
  position: relative;
  height: 3px;
  margin-top: var(--space-1);
  overflow: hidden;
  border-radius: 999px;
  background: var(--c-border);
}

.services__chips-thumb {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--c-accent);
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

.services__courses {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-5);
  padding: var(--space-4) var(--space-5);
  background: var(--c-accent-light);
  border: 1px solid color-mix(in srgb, var(--c-accent) 40%, transparent);
  border-radius: var(--radius-m);
  transition: box-shadow var(--dur-fast) var(--ease-out);

  &:hover {
    box-shadow: var(--shadow-card-hover);
  }
}

.services__courses-title {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
  font-weight: 600;
}

.services__courses-text p {
  margin-top: var(--space-1);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.6;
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

@media (max-width: 679px) {
  .services__courses {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (min-width: 1080px) {
  .services__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
