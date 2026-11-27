<script setup lang="ts">
// Политика конфиденциальности (152-ФЗ) — рендер по константам (CONTEXT §8).
// Состав разделов — ч. 2 ст. 18.1; маркировка Meta — в футере каждой страницы.
// ⚠️ Перед запуском: реквизиты ИП и финальная вычитка юристом (CONTEXT §11.2).
import { policySections, policyUpdated } from '~/constants/policy'

useSeoMeta({
  title: 'Политика конфиденциальности — FaceSpaPlace',
  robots: 'noindex',
})
</script>

<template>
  <main class="section">
    <div class="container policy">
      <UBreadcrumbs
        :items="[{ name: 'Главная', to: '/' }, { name: 'Политика конфиденциальности' }]"
      />

      <h1>Политика конфиденциальности</h1>
      <p class="policy-updated">{{ policyUpdated }}</p>

      <section v-for="section in policySections" :key="section.title" class="policy-section">
        <h2>{{ section.title }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph.slice(0, 40)">
          {{ paragraph }}
        </p>
      </section>

      <section class="policy-section">
        <h2>Маркировка мессенджеров</h2>
        <p>
          WhatsApp* принадлежит компании Meta Platforms Inc., признанной экстремистской
          организацией, деятельность которой запрещена на территории Российской Федерации.
          Отметка «*» рядом с упоминанием мессенджера отсылает к настоящей сноске.
        </p>
      </section>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.policy {
  max-width: 780px;
}

.policy h1 {
  margin-top: var(--space-4);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.policy-updated {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.policy-section {
  margin-top: var(--space-5);
}

.policy-section h2 {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.policy-section p {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  line-height: 1.75;
}
</style>
