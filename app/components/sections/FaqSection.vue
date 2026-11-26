<script setup lang="ts">
// FAQ (CONTEXT §4) + JSON-LD FAQPage (CONTEXT §9) для расширенного сниппета в поиске.
import { faq } from '~/constants/faq'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(faqJsonLd) }],
})
</script>

<template>
  <section id="faq" class="section faq">
    <div class="container faq__container">
      <div v-reveal class="section-head">
        <p class="section-kicker">Вопросы и ответы</p>
        <h2>Частые вопросы</h2>
      </div>

      <UAccordion :items="faq" />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.faq {
  background: var(--c-bg);
}

.faq__container {
  max-width: 780px;
}
</style>
