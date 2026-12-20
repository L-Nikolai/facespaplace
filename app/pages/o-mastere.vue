<script setup lang="ts">
// Обо мне (правки заказчицы 2026-12-14): текст от 1-го лица, видео из кабинета.
// Дипломы/реквизиты — плейсхолдеры до материалов от заказчика (CONTEXT §11).
import masterVideo from "~/assets/video/lubov.mp4";
import videoPoster from "~/assets/img/master-video-poster.jpeg";

const business = useBusinessInfo();
const { maxChat, track } = useContacts();

useSeoMeta({
  title: "Обо мне — косметолог Любовь | FaceSpaPlace",
  description:
    "Косметолог Любовь: уютный кабинет у м. Алма-Атинская, эстетическая косметология без инъекций, стерильность, подбор домашнего ухода и связь после процедур. Рейтинг 5.0.",
  ogTitle: "Любовь, которая заботится о вашей красоте — FaceSpaPlace",
  ogDescription:
    "Уютный кабинет, деликатный подход, домашний уход и поддержка после процедур.",
});

const principles = [
  {
    title: "Объясняю каждый этап",
    text: "Перед процедурой рассказываю, что будет происходить и почему; во время — предупреждаю о каждом действии. Без «сюрпризов».",
  },
  {
    title: "Работаю без боли",
    text: "Деликатные техники и бережные составы. По отзывам — «чистка прошла спокойно, без дискомфорта».",
  },
  {
    title: "Думаю о долгосрочном результате",
    text: "Подбираю домашний уход и план процедур, чтобы кожа улучшалась между визитами.",
  },
  {
    title: "Остаюсь на связи",
    text: "После процедуры уточняю, как чувствует себя кожа, и отвечаю на вопросы по уходу.",
  },
];
</script>

<template>
  <main class="section">
    <div class="container">
      <UBreadcrumbs
        :items="[{ name: 'Главная', to: '/' }, { name: 'Обо мне' }]"
      />

      <header class="master-head">
        <div class="master-head__portrait">
          <!-- preload="none" + poster: мобильные браузеры (в т.ч. WebView
            Telegram) игнорируют preload="metadata" — без постера вместо
            превью пустой прямоугольник. width/height задают пропорции до загрузки. -->
          <video
            class="master-head__video"
            :src="masterVideo"
            :poster="videoPoster"
            controls
            playsinline
            preload="none"
            width="720"
            height="1280"
          />
        </div>

        <div class="master-head__body">
          <p class="section-kicker">Обо мне</p>
          <h1>Любовь, которая заботится о вашей красоте</h1>
          <p class="master-head__lead">
            Я работаю в своём уютном кабинете, который создавала с любовью к
            каждой детали. Обожаю свою работу и дарить вам удовольствие во время
            уходовых процедур и массажей. После процедур я всегда остаюсь на
            связи: подскажу, как поддержать результат, помогу подобрать домашний
            уход и отвечу на любые вопросы. Приходите знакомиться — буду рада
            позаботиться о вас 🤍
          </p>
          <div class="master-head__badges">
            <UBadge tone="accent">
              <UIcon name="star" :size="13" />
              {{ business.rating.value }} · {{ business.rating.count }} оценок
              на Яндекс.Картах
            </UBadge>
            <UBadge tone="gold">
              <UIcon name="award" :size="13" />
              «Хорошее место {{ business.rating.awardYear }}»
            </UBadge>
          </div>
          <div class="master-head__actions">
            <UButton
              :href="`tel:${business.phone.tel}`"
              @click="track('click_call')"
            >
              <UIcon name="phone" :size="16" />
              Записаться
            </UButton>
            <UButton
              variant="outline"
              :href="maxChat"
              target="_blank"
              rel="noopener"
              @click="track('click_book_max')"
            >
              Написать в MAX
            </UButton>
          </div>
        </div>
      </header>

      <section class="master-principles" aria-labelledby="principles-title">
        <h2>Подход к работе</h2>
        <div class="master-principles__grid">
          <article
            v-for="principle in principles"
            :key="principle.title"
            v-reveal
            class="master-principle"
          >
            <h3>{{ principle.title }}</h3>
            <p>{{ principle.text }}</p>
          </article>
        </div>
      </section>

      <section class="master-docs" aria-labelledby="docs-title">
        <h2>Образование и сертификаты</h2>
        <div class="master-docs__placeholder">
          <UIcon name="award" :size="28" />
          <p>
            Блок для скан-копий дипломов и сертификатов мастера. Заполняется
            после предоставления документов — для YMYL-доверия поисковых систем
            (CONTEXT §9).
          </p>
        </div>
      </section>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.master-head {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
  margin-top: var(--space-4);
}

.master-head__portrait {
  overflow: hidden;
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-card);
}

.master-head__video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.master-head__body h1 {
  margin-top: var(--space-3);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.master-head__lead {
  margin-top: var(--space-3);
  color: var(--c-text-muted);
  line-height: 1.75;
}

.master-head__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.master-head__actions {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-5);
}

.master-principles h2,
.master-docs h2 {
  font-family: var(--font-heading);
  font-size: var(--fs-h2);
  margin-top: var(--space-4);
}

.master-principles__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  margin-top: var(--space-4);
}

.master-principle {
  padding: var(--space-4);
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
}

.master-principle h3 {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.master-principle p {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.7;
}

.master-docs {
  margin-top: var(--space-7);
}

.master-docs__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding: var(--space-6);
  text-align: center;
  background: var(--c-bg);
  border: 1px dashed var(--c-border);
  border-radius: var(--radius-l);
  color: var(--c-text-muted);
}

.master-docs__placeholder svg {
  color: var(--c-accent-dark);
}

.master-docs__placeholder p {
  max-width: 480px;
  font-size: var(--fs-small);
  line-height: 1.7;
}

@media (width >= 720px) {
  .master-head {
    grid-template-columns: minmax(260px, 380px) 1fr;
    gap: var(--space-6);
    align-items: start;
  }

  .master-head__portrait {
    min-height: 380px;
    position: sticky;
    top: 96px;
  }

  .master-head__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  .master-principles__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
