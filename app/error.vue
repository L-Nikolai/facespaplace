<script setup lang="ts">
// Кастомная страница ошибки: пререндерится в /404.html (nginx error_page, CONTEXT §6).
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const business = useBusinessInfo()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: is404.value
    ? 'Страница не найдена — FaceSpaPlace'
    : 'Ошибка сервера — FaceSpaPlace',
  robots: 'noindex',
})

function handleError() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <div class="container error-page__inner">
      <p class="error-page__code">{{ props.error.statusCode }}</p>
      <h1 class="error-page__title">
        {{ is404 ? 'Такой страницы нет' : 'Что-то пошло не так' }}
      </h1>
      <p class="error-page__text">
        {{
          is404
            ? 'Возможно, страницу перенесли или её адрес указан с опечаткой.'
            : 'Попробуйте обновить страницу или вернуться на главную.'
        }}
      </p>
      <div class="error-page__actions">
        <UButton size="lg" @click="handleError">
          На главную
        </UButton>
        <UButton variant="outline" size="lg" :href="`tel:${business.phone.tel}`">
          <UIcon name="phone" :size="16" />
          Позвонить нам
</UButton>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.error-page {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  background:
    radial-gradient(60% 80% at 85% 10%, rgb(79 179 169 / 12%), transparent 60%),
    var(--c-bg);
}

.error-page__inner {
  text-align: center;
  width: 100%;
  padding-block: var(--space-7);
}

.error-page__code {
  font-family: var(--font-heading);
  font-size: clamp(4rem, 10vw, 7rem);
  font-weight: 700;
  color: var(--c-accent);
  line-height: 1;
}

.error-page__title {
  margin-top: var(--space-3);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.error-page__text {
  margin-top: var(--space-3);
  color: var(--c-text-muted);
}

.error-page__actions {
  display: grid;
  gap: var(--space-3);
  justify-items: center;
  margin-top: var(--space-5);
}

@media (width >= 560px) {
  .error-page__actions {
    grid-auto-flow: column;
    justify-content: center;
  }
}
</style>
