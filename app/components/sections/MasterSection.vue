<script setup lang="ts">
// «Обо мне» (правки заказчицы 2026-12-14): текст от 1-го лица, фото №2,
// преимущества от 1-го лица. Персональный бренд + YMYL-доверие.
import portrait2Avif from "~/assets/img/master-2.avif";
import portrait2Jpeg from "~/assets/img/master-2.jpeg";

const { telegramChat, bookMessage, maxChat, track } = useContacts();
const { bookClick } = useContactSheet();

const advantages = [
  "Работаю со стерильными инструментами и одноразовыми материалами",
  "Объясняю каждый этап процедуры",
  "Подбираю домашний уход",
  "Остаюсь на связи после процедуры",
];
</script>

<template>
  <section id="master" class="section master">
    <div class="container master__grid">
      <div v-reveal class="master__portrait">
        <picture>
          <source :srcset="portrait2Avif" type="image/avif" />
          <img
            class="master__portrait-photo"
            :src="portrait2Jpeg"
            alt="Любовь — мастер кабинета косметологии FaceSpaPlace"
            width="960"
            height="1280"
            loading="lazy"
          />
        </picture>
      </div>

      <div v-reveal="100" class="master__body">
        <p class="section-kicker">Обо мне</p>
        <h2>Любовь, которая заботится о вашей красоте</h2>
        <p class="master__text">
          Я работаю в своём уютном кабинете, который создавала с любовью к
          каждой детали. Обожаю свою работу и дарить вам удовольствие во время
          уходовых процедур и массажей. После процедур я всегда остаюсь на
          связи: подскажу, как поддержать результат, помогу подобрать домашний
          уход и отвечу на любые вопросы. Приходите знакомиться — буду рада
          позаботиться о вас 🤍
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
            Записаться ко мне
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
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-card);
}

.master__portrait-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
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
    position: sticky;
    top: 96px;
    border-radius: 200px 200px var(--radius-l) var(--radius-l);
  }

  .master__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
}
</style>
