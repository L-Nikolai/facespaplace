<script setup lang="ts">
// Контакты (CONTEXT §4): NAP, часы, карта по клику. Разметка организации — глобальная.
useSeoMeta({
  title: "Контакты FaceSpaPlace — Москва, ул. Ключевая 24к1 (м. Алма-Атинская)",
  description:
    "Кабинет косметологии FaceSpaPlace: Москва, ул. Ключевая 24к1, 5 минут от м. Алма-Атинская. Ежедневно 10:00–20:00. Телефон +7 (953) 964-66-77, парковка рядом.",
  ogTitle: "Контакты — FaceSpaPlace",
  ogDescription:
    "Москва, ул. Ключевая 24к1 — 5 минут от м. Алма-Атинская. Ежедневно 10:00–20:00.",
});
</script>

<template>
  <main class="section">
    <div class="container">
      <UBreadcrumbs
        :items="[{ name: 'Главная', to: '/' }, { name: 'Контакты' }]"
      />

      <header class="contacts-head">
        <p class="section-kicker">Контакты</p>
        <h1>Как меня найти</h1>
        <p class="contacts-head__lead">
          Мы в шаговой доступности от метро — подробный маршрут подскажем при
          записи.
        </p>
      </header>

      <ContactsSection />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.contacts-head {
  margin-top: var(--space-4);
  max-width: 640px;
}

.contacts-head h1 {
  margin-top: var(--space-3);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.contacts-head__lead {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  line-height: 1.7;
}
</style>
