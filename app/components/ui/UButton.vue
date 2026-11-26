<script setup lang="ts">
// Базовая кнопка дизайн-системы (CONTEXT §5). Рендерит <a> при href, иначе <button>.
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'outline' | 'ghost'
    size?: 'md' | 'lg'
    href?: string
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', href: undefined, type: 'button', disabled: false },
)
</script>

<template>
  <component
    :is="props.href ? 'a' : 'button'"
    :href="props.href"
    :type="props.href ? undefined : props.type"
    :disabled="props.href ? undefined : props.disabled"
    class="u-button"
    :class="[`u-button--${props.variant}`, `u-button--${props.size}`]"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.u-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px; // доступность: мин. зона клика (CONTEXT §5)
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out),
    transform var(--dur-fast) var(--ease-out);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid var(--c-accent-dark);
    outline-offset: 2px;
  }

  &--md {
    font-size: 0.95rem;
  }

  &--lg {
    min-height: 52px;
    padding: 0.8rem 1.8rem;
    font-size: 1.05rem;
  }

  &--primary {
    background: var(--c-accent-dark);
    color: #fff;

    &:hover:not(:disabled) {
      background: var(--c-accent-deep);
      box-shadow: var(--shadow-card-hover);
    }
  }

  &--outline {
    border-color: var(--c-accent-dark);
    color: var(--c-accent-deep);
    background: transparent;

    &:hover:not(:disabled) {
      background: var(--c-accent-light);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--c-accent-deep);

    &:hover:not(:disabled) {
      background: var(--c-accent-light);
    }
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
}
</style>
