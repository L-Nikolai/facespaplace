<script setup lang="ts">
// Бейдж-пилюля: рейтинг, награда, чипы категорий.
const props = withDefaults(
  defineProps<{
    tone?: "accent" | "gold";
  }>(),
  { tone: "accent" },
);
</script>

<template>
  <span class="u-badge" :class="`u-badge--${props.tone}`">
    <slot />
  </span>
</template>

<style lang="scss" scoped>
.u-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-size: var(--fs-small);
  font-weight: 600;
  line-height: 1.4;
  justify-content: center;
  min-width: 4.8rem;
  white-space: nowrap;

  &--accent {
    background: var(--c-accent-light);
    color: var(--c-accent-deep);
  }

  &--gold {
    background: rgb(201 169 110 / 12%);
    color: #8a6d3b;
  }
}
</style>
