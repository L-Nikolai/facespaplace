<script setup lang="ts">
// Баннер «Курсы массажа лица» (задача заказчицы 2026-12-22): курс из 10 сеансов
// 2–3 раза в неделю с выгодой за сеанс. CTA — шит записи (мессенджеры):
// график курса 2–3 раза в неделю согласовывается в диалоге; детали техник —
// на страницах услуг. Данные курсов — constants/courses.ts (общие с /uslugi).
import { massageCourses } from "~/constants/courses";

const { bookClick } = useContactSheet();
const { telegramChat } = useContacts();
</script>

<template>
  <section class="courses" aria-labelledby="courses-title">
    <div class="container">
      <p class="section-kicker">Курсы массажа лица</p>
      <h2 id="courses-title">Массаж лица курсом — результат, который остаётся</h2>
      <p class="courses__lead">
        Кожа любит регулярность: курс из 10 сеансов 2–3 раза в неделю даёт
        стойкий эффект — тонус, чёткий овал, сияние. Выгода — до 300 ₽ с
        каждого сеанса.
      </p>

      <ul class="courses__list">
        <li
          v-for="course in massageCourses"
          :key="course.name"
          v-reveal
          class="courses__item"
        >
          <p class="courses__name">{{ course.name }}</p>
          <p class="courses__price">
            {{ course.price }}
            <span class="courses__old">за курс 10 сеансов</span>
          </p>
          <p class="courses__per">
            {{ course.perSession }} вместо {{ course.perSessionOld }} за сеанс
          </p>
          <a
            class="courses__book"
            :href="telegramChat(`Здравствуйте! Хочу записаться на курс «${course.name}»`)"
            target="_blank"
            rel="noopener"
            @click="bookClick($event, 'click_book_telegram', course.name)"
          >
            <UIcon name="telegram" :size="16" />
            Записаться
          </a>
        </li>
      </ul>

      <NuxtLink class="courses__ghost" to="/uslugi">О массажах подробнее</NuxtLink>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.courses {
  padding-block: var(--space-7);
  background: var(--c-accent-deep);
  color: #fff;

  .section-kicker {
    color: var(--c-accent-light);
  }

  h2 {
    margin-top: var(--space-3);
    max-width: 640px;
    font-family: var(--font-heading);
    font-size: var(--fs-h2);
  }
}

.courses__lead {
  margin-top: var(--space-3);
  max-width: 560px;
  color: rgb(255 255 255 / 75%);
  line-height: 1.7;
}

.courses__list {
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

.courses__item {
  padding: var(--space-4);
  background: rgb(255 255 255 / 8%);
  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: var(--radius-m);
}

.courses__name {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.courses__price {
  margin-top: var(--space-2);
  font-weight: 800;
  font-size: 1.45rem;
  font-variant-numeric: tabular-nums;
}

.courses__old {
  display: block;
  color: rgb(255 255 255 / 60%);
  font-weight: 500;
  font-size: var(--fs-small);
}

.courses__per {
  margin-top: var(--space-1);
  color: rgb(255 255 255 / 75%);
  font-size: var(--fs-small);
}

.courses__book {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: var(--space-3);
  padding: 0.55rem 1.2rem;
  background: var(--c-surface);
  color: var(--c-accent-deep);
  font-weight: 700;
  font-size: var(--fs-small);
  border-radius: 999px;
  text-decoration: none;
  transition: opacity var(--dur-fast) var(--ease-out);

  &:hover {
    opacity: 0.88;
  }
}

.courses__ghost {
  display: inline-flex;
  align-items: center;
  margin-top: var(--space-5);
  padding: 0.8rem 1.6rem;
  border: 1px solid rgb(255 255 255 / 45%);
  border-radius: 999px;
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  transition: border-color var(--dur-fast) var(--ease-out);

  &:hover {
    border-color: #fff;
  }
}

@media (width >= 680px) {
  .courses__list {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
