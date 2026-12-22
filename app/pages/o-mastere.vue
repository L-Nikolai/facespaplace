<script setup lang="ts">
// Обо мне (правки заказчицы 2026-12-14): текст от 1-го лица, видео из кабинета.
// Дипломы/реквизиты — плейсхолдеры до материалов от заказчика (CONTEXT §11).
import masterVideo from "~/assets/video/lubov.mp4";
import videoPoster from "~/assets/img/master-video-poster.jpeg";
import certDiplom from "~/assets/img/cert-diplom-spa-estetist.jpeg";
import certCollagene from "~/assets/img/cert-collagene-couperose.jpeg";
import certGeltek from "~/assets/img/cert-geltek-desincrustation.jpeg";
import certMassage from "~/assets/img/cert-mirk-sensitiv-massage.jpeg";
import certMicrocurrent from "~/assets/img/cert-mirk-microcurrent.jpeg";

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

// Сертификаты мастера (материалы от заказчицы 2026-12-21): порядок хронологический,
// клик открывает полноразмерный документ в новой вкладке. Контент для YMYL-доверия (CONTEXT §9).
const certificates = [
  {
    src: certDiplom,
    alt: "Диплом о профессиональной переподготовке «Специалист в области прикладной эстетики (SPA-эстетист)», МИРК им. З.М. Никифоровой, 2022",
    width: 1600,
    height: 1200,
    caption: "SPA-эстетист — МИРК, 2022",
  },
  {
    src: certCollagene,
    alt: "Сертификат семинара Collagene 3D Medical «Инновационные технологии коллагенотерапии в коррекции купероза», апрель 2023",
    width: 1200,
    height: 1600,
    caption: "Коллагенотерапия купероза — Collagene 3D Medical, 2023",
  },
  {
    src: certMicrocurrent,
    alt: "Сертификат МИРК о прохождении курса «Микротоковая терапия лица и тела», июль 2026",
    width: 1600,
    height: 1131,
    caption: "Микротоковая терапия лица и тела — МИРК, 2026",
  },
  {
    src: certMassage,
    alt: "Сертификат МИРК о прохождении курса «Сенситивно-чувственный массаж», октябрь 2026",
    width: 1600,
    height: 1131,
    caption: "Сенситивно-чувственный массаж — МИРК, 2026",
  },
  {
    src: certGeltek,
    alt: "Сертификат семинара GELTEK «Гальваническая дезинкрустация в арсенале практикующего косметолога»",
    width: 1200,
    height: 1600,
    caption: "Гальваническая дезинкрустация — GELTEK",
  },
];

// Карусель — нативный scroll-snap, без библиотек (CONTEXT §7): свайп на тач-
// устройствах, стрелки листают по одной карточке и дизейблятся на краях.
const docsTrack = ref<HTMLElement | null>(null);
const atStart = ref(true);
const atEnd = ref(false);

function scrollDocs(direction: 1 | -1) {
  const track = docsTrack.value;
  if (!track) return;
  const card = track.querySelector<HTMLElement>(".master-docs__item");
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = (card?.offsetWidth ?? track.clientWidth) + gap;
  track.scrollBy({ left: direction * step, behavior: "smooth" });
}

function updateDocsArrows() {
  const track = docsTrack.value;
  if (!track) return;
  atStart.value = track.scrollLeft <= 4;
  atEnd.value = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
}

onMounted(() => {
  docsTrack.value?.addEventListener("scroll", updateDocsArrows, { passive: true });
  updateDocsArrows();
});

onBeforeUnmount(() => {
  docsTrack.value?.removeEventListener("scroll", updateDocsArrows);
});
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
            <a
              class="master-head__rating-link"
              :href="business.links.yandexReviews"
              target="_blank"
              rel="noopener"
              aria-label="Отзывы на Яндекс.Картах"
            >
              <UBadge tone="accent">
                <UIcon name="star" :size="13" />
                {{ business.rating.value.toFixed(1) }} · {{ business.rating.count }} оценок
                на Яндекс.Картах
              </UBadge>
            </a>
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
        <div class="master-docs__head">
          <h2 id="docs-title">Образование и сертификаты</h2>
          <div class="master-docs__arrows">
            <button
              class="master-docs__arrow"
              type="button"
              :disabled="atStart"
              aria-label="Предыдущий сертификат"
              @click="scrollDocs(-1)"
            >
              <UIcon name="arrow-left" :size="20" />
            </button>
            <button
              class="master-docs__arrow"
              type="button"
              :disabled="atEnd"
              aria-label="Следующий сертификат"
              @click="scrollDocs(1)"
            >
              <UIcon name="arrow-right" :size="20" />
            </button>
          </div>
        </div>

        <ul
          ref="docsTrack"
          class="master-docs__track"
          aria-label="Сертификаты мастера"
        >
          <li
            v-for="certificate in certificates"
            v-reveal
            :key="certificate.src"
            class="master-docs__item"
          >
            <a
              class="master-docs__link"
              :href="certificate.src"
              target="_blank"
              rel="noopener"
              :aria-label="`Открыть документ в новом окне: ${certificate.caption}`"
            >
              <img
                class="master-docs__image"
                :src="certificate.src"
                :alt="certificate.alt"
                :width="certificate.width"
                :height="certificate.height"
                loading="lazy"
              />
            </a>
            <p class="master-docs__caption">{{ certificate.caption }}</p>
          </li>
        </ul>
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

.master-head__rating-link {
  display: inline-flex;
  text-decoration: none;
  transition: opacity var(--dur-fast) var(--ease-out);

  &:hover {
    opacity: 0.85;
  }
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

.master-docs__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-4);
}

.master-docs__arrows {
  display: flex;
  gap: var(--space-2);
}

.master-docs__arrow {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: var(--c-accent-light);
  color: var(--c-accent-deep);
  cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out);

  &:hover {
    background: color-mix(in srgb, var(--c-accent-light) 70%, var(--c-accent));
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
}

.master-docs__track {
  margin: var(--space-3) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(72vw, 320px);
  gap: var(--space-3);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.master-docs__item {
  scroll-snap-align: start;
}

.master-docs__link {
  display: block;
  overflow: hidden;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur-fast) var(--ease-out);

  &:hover {
    transform: translateY(-2px);
  }
}

.master-docs__image {
  display: block;
  width: 100%;
  height: auto;
}

.master-docs__caption {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.5;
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
