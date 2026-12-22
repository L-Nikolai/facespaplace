<script setup lang="ts">
// Главная (Фаза 1): секции в порядке §4 CONTEXT. Полный SEO-набор мета-тегов.
// Числа рейтинга — из rating.generated.json (обновляются скриптом при сборках).
const business = useBusinessInfo()

useSeoMeta({
  title: 'FaceSpaPlace — косметолог у м. Алма-Атинская: чистка лица, BioRePeel, хиромассаж',
  description: `Кабинет косметологии в 5 минутах от м. Алма-Атинская. Чистка лица от 2 500 ₽, пилинг BioRePeel 3 900 ₽, сенситивный массаж тела. Рейтинг ${business.rating.value.toFixed(1)} — ${business.rating.count} оценок, «Хорошее место ${business.rating.awardYear}». Запись в Telegram или MAX.`,
  ogTitle: 'FaceSpaPlace — ваш личный косметолог у дома',
  ogDescription:
    'Чистка лица, пилинги, массаж лица и брови. Рейтинг 5.0 на Яндекс.Картах, награда «Хорошее место 2026».',
})
</script>

<template>
  <main>
    <HeroSection />
    <CoursesBanner />
    <ServicesSection />
    <MasterSection />
    <StepsSection />
    <ReviewsSection />
    <FaqSection />
    <ContactsSection />
  </main>
</template>
