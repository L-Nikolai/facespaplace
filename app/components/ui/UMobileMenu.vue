<script setup lang="ts">
// Мобильное меню (burger): полноэкранная панель с навигацией по страницам.
// A11y: Esc/крестик, блок скролла body, авто-закрытие при смене роута.
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const route = useRoute()
const business = useBusinessInfo()
const { telegramChat, bookMessage, maxChat } = useContacts()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

// Смена страницы закрывает меню автоматически
watch(
  () => route.path,
  () => emit('close'),
)

watch(
  () => props.open,
  (open) => {
    if (!import.meta.client) return
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      document.addEventListener('keydown', onKeydown)
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.body.style.overflow = ''
})

const links = [
  { to: '/', label: 'Главная' },
  { to: '/uslugi', label: 'Услуги и цены' },
  { to: '/o-mastere', label: 'Обо мне' },
  { to: '/otzyvy', label: 'Отзывы' },
  { to: '/kontakty', label: 'Контакты' },
]
</script>

<template>
  <Transition name="mmenu">
    <div v-if="open" class="mmenu" role="dialog" aria-modal="true" aria-label="Меню">
      <div class="mmenu__panel">
        <div class="mmenu__head">
          <ULogo />
          <button
            class="mmenu__close"
            type="button"
            aria-label="Закрыть меню"
            @click="emit('close')"
          >
            <UIcon name="close" :size="22" />
          </button>
        </div>

        <nav class="mmenu__nav" aria-label="Меню">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="mmenu__link"
            @click="emit('close')"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <div class="mmenu__contacts">
          <a class="mmenu__phone" :href="`tel:${business.phone.tel}`">
            {{ business.phone.display }}
          </a>
          <div class="mmenu__messengers">
            <a :href="telegramChat(bookMessage())" target="_blank" rel="noopener">Telegram</a>
            <a :href="maxChat" target="_blank" rel="noopener">MAX</a>
          </div>
          <p class="mmenu__hours">{{ business.hours.text }}</p>
        </div>

        <NuxtLink to="/politika-konfidencialnosti" class="mmenu__policy" @click="emit('close')">
          Политика конфиденциальности
        </NuxtLink>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.mmenu {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: var(--c-surface);
}

.mmenu__panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--space-3) var(--space-4) calc(var(--space-5) + env(safe-area-inset-bottom));
  overflow-y: auto;
}

.mmenu__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mmenu__close {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  border: none;
  border-radius: 50%;
  background: var(--c-accent-light);
  color: var(--c-accent-deep);
  cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out);

  &:hover {
    background: color-mix(in srgb, var(--c-accent-light) 70%, var(--c-accent));
  }
}

.mmenu__nav {
  display: grid;
  margin-top: var(--space-5);
}

.mmenu__link {
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--c-border);
  color: var(--c-text);
  font-family: var(--font-heading);
  font-size: 1.25rem;
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease-out);

  &:hover {
    color: var(--c-accent-dark);
  }
}

.mmenu__contacts {
  margin-top: var(--space-5);
}

.mmenu__phone {
  display: block;
  color: var(--c-accent-dark);
  font-weight: 700;
  font-size: 1.2rem;
  font-variant-numeric: tabular-nums;
  text-decoration: none;
}

.mmenu__messengers {
  display: flex;
  gap: var(--space-4);
  margin-top: var(--space-2);

  a {
    color: var(--c-accent-dark);
    font-size: var(--fs-small);
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid currentcolor;
  }
}

.mmenu__hours {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.mmenu__policy {
  margin-top: auto;
  padding-top: var(--space-5);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.mmenu-enter-active,
.mmenu-leave-active {
  transition: opacity var(--dur-base) var(--ease-out);
}

.mmenu-enter-active .mmenu__panel,
.mmenu-leave-active .mmenu__panel {
  transition: transform var(--dur-base) var(--ease-out);
}

.mmenu-enter-from,
.mmenu-leave-to {
  opacity: 0;
}

.mmenu-enter-from .mmenu__panel,
.mmenu-leave-to .mmenu__panel {
  transform: translateY(-16px);
}
</style>
