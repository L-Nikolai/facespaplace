<script setup lang="ts">
// Шит записи (мобильный UX, задача клиента 2026-12-07): панель снизу со способами
// записи. A11y: role=dialog + aria-modal, Esc/бэкдроп/крестик, скролл body блокируется.
const { isOpen, serviceName, close } = useContactSheet()
const { business, telLink, telegramChat, bookMessage, maxChat, track } = useContacts()

const panelRef = ref<HTMLElement | null>(null)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

function onOption(goal: Parameters<typeof track>[0]) {
  track(goal)
  close()
}

watch(isOpen, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    document.addEventListener('keydown', onKeydown)
    nextTick(() => panelRef.value?.querySelector<HTMLElement>('a, button')?.focus())
  } else {
    document.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <Transition name="sheet">
    <div v-if="isOpen" class="sheet" @click.self="close">
      <div ref="panelRef" class="sheet__panel" role="dialog" aria-modal="true" aria-label="Способы записи">
        <div class="sheet__head">
          <p class="sheet__title">Записаться</p>
          <button class="sheet__close" type="button" aria-label="Закрыть" @click="close">
            <UIcon name="chevron-down" :size="22" />
          </button>
        </div>
        <p class="sheet__hint">
          Выберите удобный способ — {{ business.masterName }} ответит и подтвердит время
        </p>

        <a class="sheet__option sheet__option--phone" :href="telLink" @click="onOption('click_call')">
          <UIcon name="phone" :size="22" />
          <span class="sheet__option-text">
            <span class="sheet__option-label">Позвонить</span>
            <span class="sheet__option-sub">
              {{ business.phone.display }} · {{ business.hours.text }}
            </span>
          </span>
        </a>

        <a
          class="sheet__option"
          :href="telegramChat(bookMessage(serviceName ?? undefined))"
          target="_blank"
          rel="noopener"
          @click="onOption('click_book_telegram')"
        >
          <UIcon name="telegram" :size="22" />
          <span class="sheet__option-text">
            <span class="sheet__option-label">Telegram</span>
            <span class="sheet__option-sub">
              Заявка предзаполнится<template v-if="serviceName">: «{{ serviceName }}»</template>
            </span>
          </span>
        </a>

        <a
          class="sheet__option"
          :href="maxChat"
          target="_blank"
          rel="noopener"
          @click="onOption('click_book_max')"
        >
          <UIcon name="max" :size="22" />
          <span class="sheet__option-text">
            <span class="sheet__option-label">MAX</span>
            <span class="sheet__option-sub">{{ business.maxPhone.display }} · чат</span>
          </span>
        </a>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.sheet {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgb(34 59 56 / 45%);
}

.sheet__panel {
  width: 100%;
  max-width: 560px;
  padding: var(--space-4) var(--space-4) calc(var(--space-5) + env(safe-area-inset-bottom));
  background: var(--c-surface);
  border-radius: var(--radius-l) var(--radius-l) 0 0;
  box-shadow: 0 -8px 30px rgb(31 94 88 / 18%);
}

.sheet__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sheet__title {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
  font-weight: 600;
}

.sheet__close {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  margin-right: calc(-1 * var(--space-2));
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

.sheet__hint {
  margin-top: var(--space-1);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.5;
}

.sheet__option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 56px;
  margin-top: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  color: var(--c-accent-deep);
  text-decoration: none;
  transition:
    background var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);

  &:hover,
  &:focus-visible {
    background: var(--c-accent-light);
    border-color: var(--c-accent);
  }
}

.sheet__option--phone {
  background: var(--c-accent-dark);
  border-color: var(--c-accent-dark);
  color: #fff;

  &:hover,
  &:focus-visible {
    background: var(--c-accent-deep);
    border-color: var(--c-accent-deep);
  }

  .sheet__option-sub {
    color: rgb(255 255 255 / 75%);
  }
}

.sheet__option-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sheet__option-label {
  font-weight: 600;
}

.sheet__option-sub {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  font-variant-numeric: tabular-nums;
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity var(--dur-base) var(--ease-out);
}

.sheet-enter-active .sheet__panel,
.sheet-leave-active .sheet__panel {
  transition: transform var(--dur-base) var(--ease-out);
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

.sheet-enter-from .sheet__panel,
.sheet-leave-to .sheet__panel {
  transform: translateY(100%);
}

@media (prefers-reduced-motion: reduce) {
  .sheet-enter-active,
  .sheet-leave-active,
  .sheet-enter-active .sheet__panel,
  .sheet-leave-active .sheet__panel {
    transition: none;
  }
}
</style>
