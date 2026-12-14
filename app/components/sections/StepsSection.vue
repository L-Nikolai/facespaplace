<script setup lang="ts">
// «Как проходит визит» (CONTEXT §4): 4 шага — снятие тревожности перед первым визитом.
const steps = [
  {
    title: 'Запись',
    text: 'Позвоните или напишите мне в Telegram или MAX — подскажу свободное время и подтвержу визит.',
  },
  {
    title: 'Консультация',
    text: 'Осмотрю кожу, отвечу на вопросы и подберу процедуру — без навязывания.',
  },
  {
    title: 'Процедура',
    text: 'Работаю со стерильными инструментами и одноразовыми расходниками. Спокойная атмосфера: музыка, чай, плед.',
  },
  {
    title: 'Рекомендации',
    text: 'Составлю персональный план домашнего ухода и останусь на связи после процедуры.',
  },
] as const
</script>

<template>
  <section class="section steps">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="section-kicker">Как это работает</p>
        <h2>Как проходит визит</h2>
      </div>

      <ol class="steps__grid">
        <li v-for="(step, index) in steps" :key="step.title" v-reveal="index * 80" class="steps__card">
          <span class="steps__number" aria-hidden="true">{{ index + 1 }}</span>
          <h3 class="steps__title">{{ step.title }}</h3>
          <p class="steps__text">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.steps {
  background: var(--c-accent-light);
}

.steps__grid {
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

.steps__card {
  position: relative;
  padding: var(--space-4);
  padding-top: calc(var(--space-4) + 14px);
  background: var(--c-surface);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-card);
}

.steps__number {
  position: absolute;
  top: -20px;
  left: var(--space-4);
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--c-accent-dark);
  color: #fff;
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  box-shadow: var(--shadow-card);
}

.steps__title {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.steps__text {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.65;
}

@media (min-width: 560px) {
  .steps__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-4);
    margin-top: var(--space-6);
  }
}

@media (min-width: 1080px) {
  .steps__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
