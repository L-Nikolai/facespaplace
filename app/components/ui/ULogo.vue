<script setup lang="ts">
// Логотип (задача клиента, WEEEK 2026-12-06): знак-лотос в оттенках бирюзового
// + вордмарк «Face Spa Place» («Spa» — жирным и акцентом). Инлайн-SVG с плоскими
// заливками через CSS-переменные — без <defs>/градиентов, чтобы два экземпляра
// на странице (шапка + футер) не конфликтовали по id.
withDefaults(
  defineProps<{
    /** 'dark' — на светлом фоне (шапка); 'light' — на тёмном (футер) */
    theme?: 'dark' | 'light'
  }>(),
  { theme: 'dark' },
)
</script>

<template>
  <NuxtLink
    to="/"
    class="u-logo"
    :class="`u-logo--${theme}`"
    aria-label="Face Spa Place — на главную"
  >
    <svg class="u-logo__mark" viewBox="0 0 48 48" aria-hidden="true">
      <!-- лотос: боковые лепестки → центральный → две нижние доли -->
      <path
        d="M10 20c4 2 8.5 6.5 11 12 1.5 3.5 2 6 2 8-4-.5-8.5-3-11.5-7C9 29.5 9 24.5 10 20Z"
        fill="var(--logo-petal-side)"
      />
      <path
        d="M38 20c-4 2-8.5 6.5-11 12-1.5 3.5-2 6-2 8 4-.5 8.5-3 11.5-7 2.5-3.5 2.5-8.5 1.5-13Z"
        fill="var(--logo-petal-side)"
      />
      <path
        d="M24 8c3.5 6 5.5 12.5 5.5 18.5S27.5 37.5 24 40c-3.5-2.5-5.5-7.5-5.5-13.5S20.5 14 24 8Z"
        fill="var(--logo-petal-center)"
      />
      <path
        d="M6 32c4 0 9 2 12.5 5 2.5 2 4 4 4.5 6-4 .5-9.5-.5-13-3.5C7.5 37.5 6.5 35 6 32Z"
        fill="var(--logo-petal-base)"
      />
      <path
        d="M42 32c-4 0-9 2-12.5 5-2.5 2-4 4-4.5 6 4 .5 9.5-.5 13-3.5 2.5-2 3.5-4.5 4-7.5Z"
        fill="var(--logo-petal-base)"
      />
    </svg>
    <span class="u-logo__word">Face <strong>Spa</strong> Place</span>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.u-logo {
  --logo-petal-side: var(--c-accent);
  --logo-petal-center: var(--c-accent-dark);
  --logo-petal-base: var(--c-accent-deep);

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
  --logo-petal-side: var(--c-accent);
  --logo-petal-center: var(--c-accent-light);
  --logo-petal-base: rgb(255 255 255 / 55%);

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
