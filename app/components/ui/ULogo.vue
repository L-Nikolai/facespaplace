<script setup lang="ts">
// Логотип (задача клиента, 2026-12-09): силуэт бабочки (лёгкий, воздушный)
// в мятно-бирюзовом градиенте + вордмарк «Face Spa Place» («Spa» — жирным).
// Градиент с id через useId() — у шапки и футера свои экземпляры, id не конфликтуют.
withDefaults(
  defineProps<{
    /** 'dark' — на светлом фоне (шапка); 'light' — на тёмном (футер) */
    theme?: 'dark' | 'light'
  }>(),
  { theme: 'dark' },
)

const gradientId = useId()
</script>

<template>
  <NuxtLink
    to="/"
    class="u-logo"
    :class="`u-logo--${theme}`"
    aria-label="Face Spa Place — на главную"
  >
    <svg class="u-logo__mark" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stop-color="#b9ede5" />
          <stop offset="0.55" stop-color="#5cbcae" />
          <stop offset="1" stop-color="#2e8b82" />
        </linearGradient>
      </defs>
      <g :fill="`url(#${gradientId})`">
        <!-- верхние крылья -->
        <path
          d="M23.2 21.5C19.5 11.5 9.5 5.2 5.8 9.6c-3.1 3.8 1.3 13.6 11.4 16 2.6.6 5-1.4 6-4.1Z"
        />
        <path
          d="M24.8 21.5c3.7-10 13.7-16.3 17.4-11.9 3.1 3.8-1.3 13.6-11.4 16-2.6.6-5-1.4-6-4.1Z"
        />
        <!-- нижние крылья -->
        <path
          d="M23 28.4c-4.9-.6-11.4 1.3-11 5.3.4 4 7.3 5.2 10.8-1.5.6-1.2.5-2.7.2-3.8Z"
        />
        <path
          d="M25 28.4c4.9-.6 11.4 1.3 11 5.3-.4 4-7.3 5.2-10.8-1.5-.6-1.2-.5-2.7-.2-3.8Z"
        />
      </g>
      <!-- тело и усики -->
      <rect x="22.7" y="14" width="2.6" height="21" rx="1.3" fill="var(--c-accent-deep)" />
      <path
        d="M22.9 14.5C21 10.8 18.8 8.4 16.2 7.4"
        fill="none"
        stroke="var(--c-accent-deep)"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <path
        d="M25.1 14.5C27 10.8 29.2 8.4 31.8 7.4"
        fill="none"
        stroke="var(--c-accent-deep)"
        stroke-width="1.4"
        stroke-linecap="round"
      />
    </svg>
    <span class="u-logo__word">Face <strong>Spa</strong> Place</span>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.u-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--c-text);
  text-decoration: none;
  transition: opacity var(--dur-fast) var(--ease-out);

  &:hover {
    opacity: 0.85;
  }
}

.u-logo--light {
  color: #fff;
}

.u-logo__mark {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.u-logo__word {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  strong {
    font-weight: 800;
    color: var(--c-accent-dark);
  }
}

.u-logo--light .u-logo__word strong {
  color: var(--c-accent-light);
}

@media (max-width: 640px) {
  .u-logo__mark {
    width: 30px;
    height: 30px;
  }

  .u-logo__word {
    font-size: 1.15rem;
  }
}
</style>
