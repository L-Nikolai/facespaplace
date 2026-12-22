<script setup lang="ts">
// Отзывы (CONTEXT §4): агрегат рейтинга + карточки с Карт + ссылка на источник (доверие).
import { reviews } from '~/constants/reviews'

const business = useBusinessInfo()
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

      <ul class="reviews__grid">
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
