<script setup lang="ts">
// Sticky-CTA для мобильных (CONTEXT §3.4): появляется после hero, скрыт на десктопе.
// Safe-area для iPhone, тач-цели ≥ 44px, мягкий slide-up.
const business = useBusinessInfo()
const { whatsappLink } = useBooking()

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 480
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition name="booking-bar">
    <div v-if="visible" class="booking-bar" role="navigation" aria-label="Быстрая запись">
      <UButton class="booking-bar__button" :href="`tel:${business.phone.tel}`">
        <UIcon name="phone" :size="18" />
        Позвонить
      </UButton>
      <UButton
        v-if="whatsappLink"
        class="booking-bar__button"
        variant="outline"
        :href="whatsappLink"
        target="_blank"
        rel="noopener"
      >
        <UIcon name="whatsapp" :size="18" />
        WhatsApp*
      </UButton>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.booking-bar {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 20;
  display: flex;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  padding-bottom: calc(var(--space-2) + env(safe-area-inset-bottom));
  background: color-mix(in srgb, var(--c-surface) 94%, transparent);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--c-border);
  box-shadow: 0 -8px 30px rgb(31 94 88 / 10%);
}

.booking-bar__button {
  flex: 1;
}

@media (min-width: 768px) {
  .booking-bar {
    display: none;
  }
}

.booking-bar-enter-active,
.booking-bar-leave-active {
  transition:
    transform var(--dur-base) var(--ease-out),
    opacity var(--dur-base) var(--ease-out);
}

.booking-bar-enter-from,
.booking-bar-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
