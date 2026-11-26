<script setup lang="ts">
// Главная (Фаза 1): секции в порядке §4 CONTEXT. Полный SEO-набор мета-тегов.
useSeoMeta({
  title: 'FaceSpaPlace — косметолог у м. Алма-Атинская: чистка лица, BioRePeel, хиромассаж',
  description:
    'Кабинет косметологии в 5 минутах от м. Алма-Атинская. Чистка лица от 2 500 ₽, пилинг BioRePeel 3 900 ₽ (в Москве в среднем ~7 150 ₽). Рейтинг 5.0 — 99 оценок, «Хорошее место 2026». Запись в Telegram/WhatsApp.',
  ogTitle: 'FaceSpaPlace — ваш личный косметолог у дома',
  ogDescription:
    'Чистка лица, пилинги, массаж лица и брови. Рейтинг 5.0 на Яндекс.Картах, награда «Хорошее место 2026».',
})
</script>

<template>
  <main>
    <HeroSection />
    <ServicesSection />
    <MasterSection />
    <StepsSection />
    <ReviewsSection />
    <FaqSection />
    <ContactsSection />
  </main>
</template>
