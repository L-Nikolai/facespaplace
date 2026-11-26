<script setup lang="ts">
// Аккордеон FAQ: плавная высота (grid-rows), aria-атрибуты, ответы всегда в HTML (SEO).
import type { FaqItem } from '~/types/faq'

defineProps<{
  items: FaqItem[]
}>()

const openIndex = ref<number | null>(null)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <ul class="u-accordion">
    <li v-for="(item, index) in items" :key="item.question" class="u-accordion__item">
      <h3 class="u-accordion__heading">
        <button
          :id="`faq-trigger-${index}`"
          class="u-accordion__trigger"
          type="button"
          :aria-expanded="openIndex === index"
          :aria-controls="`faq-panel-${index}`"
          @click="toggle(index)"
        >
          <span>{{ item.question }}</span>
          <UIcon
            name="chevron-down"
            :size="18"
            class="u-accordion__chevron"
            :class="{ 'u-accordion__chevron--open': openIndex === index }"
          />
        </button>
      </h3>
      <div
        :id="`faq-panel-${index}`"
        role="region"
        :aria-labelledby="`faq-trigger-${index}`"
        class="u-accordion__panel"
        :class="{ 'u-accordion__panel--open': openIndex === index }"
      >
        <div class="u-accordion__panel-inner">
          <p>{{ item.answer }}</p>
        </div>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.u-accordion {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-3);

  &__item {
    background: var(--c-surface);
    border: 1px solid var(--c-border);
    border-radius: var(--radius-m);
    overflow: hidden;
  }

  &__heading {
    margin: 0;
  }

  &__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    width: 100%;
    min-height: 56px;
    padding: var(--space-3) var(--space-4);
    border: none;
    background: transparent;
    cursor: pointer;
    text-align: start;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: var(--fs-body);
    color: var(--c-text);

    &:focus-visible {
      outline: 2px solid var(--c-accent-dark);
      outline-offset: -2px;
    }
  }

  &__chevron {
    color: var(--c-accent-dark);
    transition: transform var(--dur-base) var(--ease-out);

    &--open {
      transform: rotate(180deg);
    }
  }

  &__panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--dur-base) var(--ease-out);

    &--open {
      grid-template-rows: 1fr;
    }
  }

  &__panel-inner {
    overflow: hidden;
    min-height: 0;

    p {
      padding: 0 var(--space-4) var(--space-4);
      color: var(--c-text-muted);
      line-height: 1.7;
    }
  }
}
</style>
