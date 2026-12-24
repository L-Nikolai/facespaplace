<script setup lang="ts">
// Корневой компонент (Nuxt 4). Layout по умолчанию для всех страниц.
// SEO-финализация (2026-12-24): canonical, og:url и og:image на всех страницах.
const route = useRoute();
const site = useSiteConfig();
const { app } = useRuntimeConfig();

// Хвостовой слэш приводим к единому виду: /path/ → /path, корень — без пути
const canonicalUrl = computed(() => {
  const path = route.path !== "/" ? route.path.replace(/\/$/, "") : "";
  return `${site.url}${path}`;
});

const ogImageUrl = `${site.url}${app.baseURL}og-image.jpeg`;

useHead({
  link: [{ rel: "canonical", href: canonicalUrl }],
  meta: [
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: ogImageUrl },
    { property: "og:image:width", content: "960" },
    { property: "og:image:height", content: "540" },
  ],
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
