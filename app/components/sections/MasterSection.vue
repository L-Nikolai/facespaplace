<script setup lang="ts">
// О мастере (CONTEXT §4): персональный бренд + YMYL-доверие.
// Портрет и дипломы — плейсхолдер до материалов от заказчика (CONTEXT §11.1).
const business = useBusinessInfo()
const { telegramChat, bookMessage, maxChat, track } = useContacts()
const { bookClick } = useContactSheet()

const advantages = [
  'Стерильность и одноразовые расходные материалы',
  'Объясняет каждый этап процедуры',
  'Подбирает домашний уход',
  'Остаётся на связи после процедуры',
]
</script>

<template>
  <section id="master" class="section master">
    <div class="container master__grid">
      <div v-reveal class="master__portrait" aria-hidden="true">
        <span class="master__portrait-letter">{{ business.masterName.charAt(0) }}</span>
        <span class="master__portrait-note">
          Фото и дипломы — блок для материалов от заказчика
        </span>
      </div>

      <div v-reveal="100" class="master__body">
        <p class="section-kicker">О мастере</p>
        <h2>Вас принимает {{ business.masterName }}</h2>
        <p class="master__text">
          Один мастер — от записи до результата. {{ business.masterName }} ведёт приём
          лично: знает историю вашей кожи, подбирает домашний уход и остаётся
          на связи после процедур.
        </p>
        <p class="master__text">
          Подход — деликатность и долгосрочный результат: объясняет каждый этап,
          работает без боли и не навязывает лишнего. По отзывам клиентов —
          «специалист, к которому хочется возвращаться».
        </p>

        <ul class="master__advantages">
          <li v-for="advantage in advantages" :key="advantage">
            <UIcon name="check" :size="16" />
            <span>{{ advantage }}</span>
          </li>
        </ul>

        <div class="master__actions">
          <UButton
            :href="telegramChat(bookMessage())"
            target="_blank"
            rel="noopener"
            @click="bookClick($event, 'click_book_telegram')"
          >
            <UIcon name="telegram" :size="16" />
            Записаться к {{ business.masterName }}
          </UButton>
          <UButton
            variant="ghost"
            :href="maxChat"
            target="_blank"
            rel="noopener"
            @click="track('click_book_max')"
          >
            Или написать в MAX
          </UButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.master {
  background: var(--c-bg);
}

.master__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

.master__portrait {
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

.master__portrait-letter {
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

.master__portrait-note {
  color: var(--c-accent-deep);
  font-size: var(--fs-small);
  text-align: center;
  max-width: 220px;
  opacity: 0.8;
}

.master__text {
  margin-top: var(--space-3);
  color: var(--c-text-muted);
  line-height: 1.75;
}

.master__advantages {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-2);
}

.master__advantages li {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.master__advantages svg {
  color: var(--c-accent-dark);
  flex-shrink: 0;
}

.master__actions {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-5);
}

.master__actions :deep(.u-button) {
  justify-self: start;
}

@media (min-width: 720px) {
  .master__grid {
    grid-template-columns: minmax(260px, 380px) 1fr;
    gap: var(--space-6);
    align-items: start;
  }

  .master__portrait {
    min-height: 380px;
    position: sticky;
    top: 96px;
  }

  .master__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
}
</style>
