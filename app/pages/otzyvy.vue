<script setup lang="ts">
// Отзывы (CONTEXT §4): полный список курируемых отзывов + ссылка на источник.
// Числа рейтинга — из rating.generated.json (обновляются скриптом при сборках).
import { reviews } from '~/constants/reviews'

const business = useBusinessInfo()

useSeoMeta({
  title: `Отзывы о кабинете FaceSpaPlace — рейтинг ${business.rating.value.toFixed(1)} на Яндекс.Картах`,
  description: `Отзывы (${business.rating.reviewsCount}) с рейтингом ${business.rating.value.toFixed(1)} о косметологе FaceSpaPlace: чистки, массажи лица, пилинги, брови и ресницы. Читайте реальные отзывы клиентов на Яндекс.Картах.`,
  ogDescription: `Рейтинг ${business.rating.value.toFixed(1)} — ${business.rating.count} оценок на Яндекс.Картах.`,
  ogTitle: 'Отзывы клиентов — FaceSpaPlace',
})
</script>

<template>
  <main class="section">
    <div class="container">
      <UBreadcrumbs :items="[{ name: 'Главная', to: '/' }, { name: 'Отзывы' }]" />

      <header class="reviews-head">
        <p class="section-kicker">Отзывы</p>
        <h1>Ваши слова — моя мотивация</h1>
        <p class="reviews-head__lead">
          Я внимательно отношусь к обратной связи, ведь она помогает мне становиться
          лучше. Загляните в отзывы моих клиентов — возможно, именно там вы найдёте
          ответ на свой вопрос.
        </p>
        <div class="reviews-head__aggregate">
          <a
            class="reviews-head__rating-link"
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
          <span class="reviews-head__meta">
            {{ business.rating.count }} оценок ·
            {{ business.rating.reviewsCount }}
            {{ pluralizeRu(business.rating.reviewsCount, ['отзыв', 'отзыва', 'отзывов']) }} на
            <a :href="business.links.yandexMaps" target="_blank" rel="noopener">Яндекс.Картах</a>
          </span>
        </div>
      </header>

      <ul class="reviews-grid">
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

      <p class="reviews-source">
        Отзывы публикуются по открытой карточке организации на Яндекс.Картах:
        <a :href="business.links.yandexMaps" target="_blank" rel="noopener">
          читать все {{ business.rating.reviewsCount }} отзывов
        </a>
      </p>

      <div class="reviews-cta">
        <UButton :href="business.links.yandexReviews" target="_blank" rel="noopener">
          <UIcon name="star" :size="16" />
          Оставить отзыв на Яндексе
        </UButton>
        <p class="reviews-cta__hint">Ваш отзыв — лучшая поддержка маленького кабинета.</p>
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.reviews-head {
  margin-top: var(--space-4);
  max-width: 640px;
}

.reviews-head h1 {
  margin-top: var(--space-3);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.reviews-head__lead {
  margin-top: var(--space-3);
  color: var(--c-text-muted);
  line-height: 1.7;
}

.reviews-head__aggregate {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-4);
}

.reviews-head__rating-link {
  display: inline-flex;
  text-decoration: none;
  transition: opacity var(--dur-fast) var(--ease-out);

  &:hover {
    opacity: 0.85;
  }
}

.reviews-head__meta {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.reviews-grid {
  margin: var(--space-5) 0 0;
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
  height: 100%;
  padding: var(--space-4);
  background: var(--c-surface);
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

.reviews-source {
  margin-top: var(--space-5);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.reviews-cta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
}

.reviews-cta__hint {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

@media (max-width: 679px) {
  .reviews-cta {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }
}

@media (width >= 680px) {
  .reviews-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (width >= 1080px) {
  .reviews-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
