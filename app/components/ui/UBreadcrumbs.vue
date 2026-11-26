<script setup lang="ts">
// Хлебные крошки (CONTEXT §9): nav + aria. JSON-LD BreadcrumbList — на страницах.
export interface BreadcrumbItem {
  name: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav class="u-breadcrumbs" aria-label="Хлебные крошки">
    <ol class="u-breadcrumbs__list">
      <li v-for="(item, index) in items" :key="item.name" class="u-breadcrumbs__item">
        <NuxtLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          class="u-breadcrumbs__link"
        >
          {{ item.name }}
        </NuxtLink>
        <span
          v-else
          class="u-breadcrumbs__current"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          {{ item.name }}
        </span>
        <span v-if="index < items.length - 1" class="u-breadcrumbs__sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
.u-breadcrumbs__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.u-breadcrumbs__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--fs-small);
}

.u-breadcrumbs__link {
  color: var(--c-accent-dark);
  text-decoration: none;
}

.u-breadcrumbs__link:hover {
  color: var(--c-accent-deep);
  text-decoration: underline;
}

.u-breadcrumbs__current {
  color: var(--c-text-muted);
}

.u-breadcrumbs__sep {
  color: var(--c-text-muted);
  opacity: 0.6;
}
</style>
