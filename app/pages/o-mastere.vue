<script setup lang="ts">
// О мастере (CONTEXT §4): персональный бренд + YMYL-доверие.
// Дипломы/реквизиты — плейсхолдеры до материалов от заказчика (CONTEXT §11).
const business = useBusinessInfo()
const { maxChat, track } = useContacts()

useSeoMeta({
  title: 'Косметолог Любовь — кабинет FaceSpaPlace у м. Алма-Атинская',
  description:
    'Мастер-косметолог Любовь: эстетическая косметология без инъекций, стерильность, подбор домашнего ухода и связь после процедур. Рейтинг 5.0, «Хорошее место 2026».',
  ogTitle: `Вас принимает ${business.masterName} — FaceSpaPlace`,
  ogDescription:
    'Один мастер — от записи до результата. Деликатный подход, домашний уход, поддержка после процедур.',
})

const principles = [
  {
    title: 'Объясняет каждый этап',
    text: 'Перед процедурой рассказывает, что будет происходить и почему; во время — предупреждает о каждом действии. Без «сюрпризов».',
  },
  {
    title: 'Работает без боли',
    text: 'Деликатные техники и бережные составы. По отзывам — «чистка прошла спокойно, без дискомфорта».',
  },
  {
    title: 'Думает о долгосрочном результате',
    text: 'Подбирает домашний уход и план процедур, чтобы кожа улучшалась между визитами.',
  },
  {
    title: 'Остаётся на связи',
    text: 'После процедуры уточняет, как чувствует себя кожа, и отвечает на вопросы по уходу.',
  },
]
</script>

<template>
  <main class="section">
    <div class="container">
      <UBreadcrumbs :items="[{ name: 'Главная', to: '/' }, { name: 'О мастере' }]" />

      <header class="master-head">
        <div class="master-head__portrait" aria-hidden="true">
          <span class="master-head__letter">{{ business.masterName.charAt(0) }}</span>
          <span class="master-head__note">
            Фото и дипломы — блок для материалов от заказчика
          </span>
        </div>

        <div class="master-head__body">
          <p class="section-kicker">О мастере</p>
          <h1>Вас принимает {{ business.masterName }}</h1>
          <p class="master-head__lead">
            Один мастер — от записи до результата. {{ business.masterName }} ведёт приём
            лично: знает историю вашей кожи, подбирает домашний уход и остаётся
            на связи после процедур.
          </p>
          <div class="master-head__badges">
            <UBadge tone="accent">
              <UIcon name="star" :size="13" />
              {{ business.rating.value }} · {{ business.rating.count }} оценок на Яндекс.Картах
            </UBadge>
            <UBadge tone="gold">
              <UIcon name="award" :size="13" />
              «Хорошее место {{ business.rating.awardYear }}»
            </UBadge>
          </div>
          <div class="master-head__actions">
            <UButton :href="`tel:${business.phone.tel}`" @click="track('click_call')">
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
          <article v-for="principle in principles" :key="principle.title" v-reveal class="master-principle">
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
            Блок для скан-копий дипломов и сертификатов мастера. Заполняется после
            предоставления документов — для YMYL-доверия поисковых систем (CONTEXT §9).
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
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  min-height: 260px;
  padding: var(--space-5);
  background:
    radial-gradient(80% 80% at 20% 10%, rgb(79 179 169 / 14%), transparent 65%),
    var(--c-accent-light);
  border-radius: var(--radius-l);
  border: 1px dashed color-mix(in srgb, var(--c-accent) 45%, transparent);
}

.master-head__letter {
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: var(--c-accent-dark);
  color: #fff;
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 600;
}

.master-head__note {
  color: var(--c-accent-deep);
  font-size: var(--fs-small);
  text-align: center;
  max-width: 220px;
  opacity: 0.8;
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

.master-principles {
  margin-top: var(--space-7);
}

.master-principles h2,
.master-docs h2 {
  font-family: var(--font-heading);
  font-size: var(--fs-h2);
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
