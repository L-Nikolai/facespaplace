<script setup lang="ts">
// Отзывы (CONTEXT §4): агрегат рейтинга + карточки с Карт + ссылка на источник (доверие).
// На мобильных (<680px) показываем первые 3, остальные — по кнопке
// «Показать ещё» с каскадной анимацией (задача заказчицы 2026-12-24).
import { reviews } from '~/constants/reviews'

const business = useBusinessInfo()

const VISIBLE_MOBILE = 3
const expanded = ref(false)
const isMobile = ref(false)

let mobileQuery: MediaQueryList | null = null
function syncIsMobile() {
  isMobile.value = mobileQuery?.matches ?? false
}

onMounted(() => {
  mobileQuery = window.matchMedia('(max-width: 679px)')
  syncIsMobile()
  mobileQuery.addEventListener('change', syncIsMobile)
})

onBeforeUnmount(() => {
  mobileQuery?.removeEventListener('change', syncIsMobile)
})

const moreLabel = computed(() =>
  expanded.value ? 'Свернуть' : `Показать ещё ${reviews.length - VISIBLE_MOBILE}`,
)
</script>

<template>
  <section id="otzyvy" class="section reviews">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="section-kicker">Отзывы</p>
        <h2>Ваши слова — моя мотивация</h2>
        <p class="section-lead">
          Я внимательно отношусь к обратной связи, ведь она помогает мне становиться
          лучше. Загляните в отзывы моих клиентов — возможно, именно там вы найдёте
          ответ на свой вопрос.
        </p>
        <div class="reviews__aggregate">
          <a
            class="reviews__rating-link"
            :href="business.links.yandexReviews"
            target="_blank"
            rel="noopener"
            aria-label="Отзывы на Яндекс.Картах"
          >
            <UBadge tone="accent">
              <UIcon name="star" :size="13" />
              {{ business.rating.value.toFixed(1) }}
            </UBadge>
          </a>
          <span class="reviews__meta">
            {{ business.rating.count }} оценок ·
            {{ business.rating.reviewsCount }}
            {{ pluralizeRu(business.rating.reviewsCount, ['отзыв', 'отзыва', 'отзывов']) }} на
            <a :href="business.links.yandexMaps" target="_blank" rel="noopener">Яндекс.Картах</a>
          </span>
        </div>
      </div>

      <ul
        class="reviews__grid"
        :class="{ 'reviews__grid--expanded': expanded }"
      >
        <li v-for="review in reviews" :key="review.author + review.date" v-reveal class="review-card">
          <div class="review-card__stars" aria-hidden="true">
            <UIcon v-for="i in 5" :key="i" name="star" :size="14" />
          </div>
          <p class="review-card__text">{{ review.text }}</p>
          <footer class="review-card__footer">
            <span class="review-card__author">{{ review.author }}</span>
            <time class="review-card__date" :datetime="review.date">
              {{ formatDateRu(review.date) }}
            </time>
          </footer>
        </li>
      </ul>

      <div v-if="isMobile && reviews.length > VISIBLE_MOBILE" class="reviews__more">
        <button
          class="reviews__more-btn"
          type="button"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          <span>{{ moreLabel }}</span>
          <UIcon
            name="chevron-down"
            :size="16"
            class="reviews__more-icon"
            :class="{ 'reviews__more-icon--open': expanded }"
          />
        </button>
      </div>

      <div v-reveal class="reviews__cta">
        <UButton
          variant="outline"
          :href="business.links.yandexReviews"
          target="_blank"
          rel="noopener"
        >
          <UIcon name="star" :size="16" />
          Оставить отзыв на Яндексе
        </UButton>
        <p class="reviews__cta-hint">
          Ваш отзыв — лучшая поддержка маленького кабинета.
        </p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.reviews {
  background: var(--c-surface);
}

.reviews__aggregate {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.reviews__rating-link {
  display: inline-flex;
  text-decoration: none;
  transition: opacity var(--dur-fast) var(--ease-out);

  &:hover {
    opacity: 0.85;
  }
}

.reviews__meta {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.reviews__grid {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

// Мобильный режим «показать ещё»: до гидратации карточки 4+ скрыты CSS-ом
// (без мигания), при раскрытии — каскадное появление с задержками
@media (max-width: 679px) {
  .reviews__grid:not(.reviews__grid--expanded) .review-card:nth-child(n + 4) {
    display: none;
  }

  .reviews__grid--expanded .review-card:nth-child(n + 4) {
    animation: review-in 0.5s var(--ease-out) backwards;
  }

  .reviews__grid--expanded .review-card:nth-child(4) {
    animation-delay: 60ms;
  }

  .reviews__grid--expanded .review-card:nth-child(5) {
    animation-delay: 140ms;
  }

  .reviews__grid--expanded .review-card:nth-child(6) {
    animation-delay: 220ms;
  }

  .reviews__grid--expanded .review-card:nth-child(7) {
    animation-delay: 300ms;
  }

  .reviews__grid--expanded .review-card:nth-child(8) {
    animation-delay: 380ms;
  }

  .reviews__grid--expanded .review-card:nth-child(n + 9) {
    animation-delay: 460ms;
  }
}

@keyframes review-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

.reviews__more {
  margin-top: var(--space-4);
  display: flex;
  justify-content: center;
}

.reviews__more-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.7rem 1.6rem;
  border: 1px solid var(--c-border);
  border-radius: 999px;
  background: var(--c-bg);
  color: var(--c-text);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
  transition: border-color var(--dur-fast) var(--ease-out);

  &:hover {
    border-color: var(--c-accent);
  }
}

.reviews__more-icon {
  transition: transform var(--dur-base) var(--ease-out);
}

.reviews__more-icon--open {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .reviews__grid--expanded .review-card:nth-child(n + 4) {
    animation: none;
  }
}

.review-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--c-bg);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
}

.review-card__stars {
  display: flex;
  gap: 2px;
  color: var(--c-gold);
}

.review-card__text {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.7;
}

.review-card__footer {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
}

.review-card__author {
  font-weight: 600;
  font-size: var(--fs-small);
}

.review-card__date {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.reviews__cta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.reviews__cta-hint {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

@media (max-width: 679px) {
  .reviews__cta {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }
}

@media (min-width: 680px) {
  .reviews__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .reviews__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
