<script setup lang="ts">
// Hero (структура по заказчику, правки 2026-12-09): заголовок воздушным Cormorant 400,
// «Любовь» бирюзовым, портрет справа (десктоп) / после текста (мобайл).
// Без v-reveal — это LCP-элемент.
import portraitAvif from "~/assets/img/master-portret.avif";
import portraitJpeg from "~/assets/img/master-portret.jpeg";

const business = useBusinessInfo();
const { telLink, telegramChat, bookMessage, maxChat, track } = useContacts();
const { bookClick } = useContactSheet();
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero__grid">
      <div class="hero__content">
        <h1 class="hero__title">Ваш личный эксперт по красоте</h1>

        <p class="hero__lead">
          <strong>Любовь</strong>. Частный косметолог. Работаю для тех, кто
          ценит приватность и индивидуальный подход. С любовью к коже и делу, в
          уютной атмосфере заботы.
        </p>

        <p class="hero__place">
          Кабинет косметологии · м. {{ business.address.metro }}
        </p>
        <div class="hero__badges">
          <a
            class="hero__rating-link"
            :href="business.links.yandexReviews"
            target="_blank"
            rel="noopener"
            aria-label="Отзывы на Яндекс.Картах"
          >
            <UBadge tone="accent">
              <UIcon name="star" :size="13" />
              {{ business.rating.value.toFixed(1) }} · {{ business.rating.count }} оценок на Яндекс.Картах
            </UBadge>
          </a>
          <UBadge tone="gold">
            <UIcon name="award" :size="13" />
            «Хорошее место {{ business.rating.awardYear }}»
          </UBadge>
        </div>

        <div class="hero__actions">
          <UButton
            class="hero__book"
            size="lg"
            :href="telegramChat(bookMessage())"
            target="_blank"
            rel="noopener"
            @click="bookClick($event, 'click_book_telegram')"
          >
            Записаться
          </UButton>
          <UButton
            class="hero__book-desktop"
            size="lg"
            :href="telegramChat(bookMessage())"
            target="_blank"
            rel="noopener"
            @click="track('click_book_telegram')"
          >
            <UIcon name="telegram" :size="18" />
            Записаться в Telegram
          </UButton>
          <UButton
            class="hero__book-desktop"
            variant="outline"
            size="lg"
            :href="telLink"
            @click="track('click_call')"
          >
            <UIcon name="phone" :size="18" />
            Позвонить
          </UButton>
          <UButton
            class="hero__book-desktop"
            variant="outline"
            size="lg"
            :href="maxChat"
            target="_blank"
            rel="noopener"
            @click="track('click_book_max')"
          >
            <UIcon name="max" :size="18" />
            Записаться в MAX
          </UButton>
        </div>

        <p class="hero__address">
          {{ business.address.city }}, {{ business.address.street }} ·
          {{ business.hours.text }}
        </p>
      </div>

      <!-- Портрет мастера («Фото №1» из задачи): арка, AVIF с jpeg-fallback, eager — LCP -->
      <figure class="hero__portrait">
        <picture>
          <source :srcset="portraitAvif" type="image/avif" />
          <img
            class="hero__portrait-photo"
            :src="portraitJpeg"
            alt="Любовь — мастер кабинета косметологии FaceSpaPlace"
            width="960"
            height="1280"
            fetchpriority="high"
          />
        </picture>
      </figure>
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

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-5);
    align-items: center;
    padding-block: var(--space-6);
  }

  &__title {
    font-family: var(--font-heading);
    font-weight: 400;
    font-size: var(--fs-h1);
    letter-spacing: 0.01em;
    line-height: 1.15;
  }

  &__lead {
    margin-top: var(--space-4);
    max-width: 36rem;
    color: var(--c-text-muted);
    line-height: 1.7;

    strong {
      color: var(--c-accent-dark);
      font-weight: 700;
    }
  }

  &__place {
    margin-top: var(--space-4);
    color: var(--c-accent-dark);
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.95rem;
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-top: var(--space-4);
  }

  &__rating-link {
    display: inline-flex;
    text-decoration: none;
    transition: opacity var(--dur-fast) var(--ease-out);

    &:hover {
      opacity: 0.85;
    }
  }

  &__actions {
    display: grid;
    gap: var(--space-3);
    margin-top: var(--space-5);
  }

  // Мобильная кнопка → шит записи; три явные кнопки — только на десктопе
  &__book-desktop {
    display: none;
  }

  &__address {
    margin-top: var(--space-4);
    color: var(--c-text-muted);
    font-size: var(--fs-small);
    line-height: 1.6;
  }

  &__portrait {
    margin: 0;
    min-height: 320px;
    overflow: hidden;
    border-radius: 200px 200px var(--radius-l) var(--radius-l);
    box-shadow: var(--shadow-card);
  }

  &__portrait-photo {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    // Лицо мастера — в верхней трети исходника: фиксируем фокус при вертикальном кропе
    object-position: 50% 32%;
  }
}

@media (min-width: 560px) {
  .hero__grid {
    padding-block: var(--space-7) var(--space-6);
  }
}

@media (min-width: 768px) {
  .hero__book {
    display: none;
  }

  .hero__book-desktop {
    display: inline-flex;
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
}

@media (min-width: 1024px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
    gap: var(--space-7);
  }

  .hero__portrait {
    min-height: 420px;
  }
}
</style>
