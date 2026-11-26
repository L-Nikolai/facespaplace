<script setup lang="ts">
// Диалог записи (CONTEXT §8, вариант A): услуга → дата/время → контакты → мессенджер + .ics.
// Слот не резервируется: подпись «мастер подтвердит время». Согласие ПД — 152-ФЗ.
import { services, serviceCategories } from '~/constants/services'

const business = useBusinessInfo()
const { isOpen, serviceSlug, closeBooking } = useBookingModal()
const { telegramLink, buildTelegramLink, buildWhatsappLink, getTimeSlots, downloadIcs } = useBooking()

const step = ref(1)
const selectedSlug = ref<string | null>(null)
const date = ref('')
const time = ref('')
const name = ref('')
const phone = ref('')
const comment = ref('')
const consent = ref(false)
const sent = ref(false)
const sentChannel = ref('')

const selectedService = computed(() =>
  services.find((service) => service.slug === selectedSlug.value) ?? null,
)

const slots = computed(() =>
  date.value ? getTimeSlots(date.value, selectedService.value?.durationMin ?? null) : [],
)

function localIso(offsetDays = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const todayIso = localIso()
const maxIso = localIso(60)

const stepValid = computed(() => {
  if (step.value === 1) return !!selectedSlug.value
  if (step.value === 2) return !!(date.value && time.value)
  return true
})

const submitValid = computed(
  () =>
    name.value.trim().length >= 2 &&
    phone.value.replace(/\D/g, '').length >= 10 &&
    consent.value,
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeBooking()
}

watch(isOpen, (open) => {
  if (!import.meta.client) return
  if (open) {
    if (serviceSlug.value) {
      selectedSlug.value = serviceSlug.value
      step.value = 2
    } else {
      step.value = 1
    }
    sent.value = false
    document.addEventListener('keydown', onKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

function downloadSelected() {
  if (!selectedService.value) return
  downloadIcs({
    serviceName: selectedService.value.name,
    date: date.value,
    time: time.value,
    durationMin: selectedService.value.durationMin ?? undefined,
  })
  trackEvent('booking_ics_download')
}

function submit(channel: 'whatsapp' | 'telegram') {
  if (!submitValid.value || !selectedService.value) return
  const request = {
    serviceName: selectedService.value.name,
    date: date.value,
    time: time.value,
    name: name.value.trim(),
    phone: phone.value.trim(),
    comment: comment.value.trim() || undefined,
    durationMin: selectedService.value.durationMin ?? undefined,
  }
  const link =
    channel === 'telegram' ? buildTelegramLink(request) : buildWhatsappLink(request)
  if (!link) return
  window.open(link, '_blank', 'noopener')
  sentChannel.value = channel === 'telegram' ? 'Telegram' : 'WhatsApp'
  trackEvent(channel === 'telegram' ? 'booking_submit_telegram' : 'booking_submit_whatsapp')
  sent.value = true
}
</script>

<template>
  <Teleport to="body">
    <Transition name="booking-fade">
      <div v-if="isOpen" class="booking-overlay" @click.self="closeBooking">
        <div
          class="booking-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Запись на процедуру"
        >
          <header class="booking-head">
            <h2 class="booking-title">Запись на процедуру</h2>
            <button
              class="booking-close"
              type="button"
              aria-label="Закрыть"
              @click="closeBooking"
            >
              ×
            </button>
          </header>

          <ol v-if="!sent" class="booking-steps" aria-hidden="true">
            <li :class="{ 'booking-steps-active': step >= 1 }">Услуга</li>
            <li :class="{ 'booking-steps-active': step >= 2 }">Дата и время</li>
            <li :class="{ 'booking-steps-active': step >= 3 }">Контакты</li>
          </ol>

          <div v-if="!sent" class="booking-body">
            <fieldset v-if="step === 1" class="booking-step">
              <legend class="visually-hidden">Выберите услугу</legend>
              <div v-for="category in serviceCategories" :key="category.id" class="booking-group">
                <p class="booking-group-title">{{ category.name }}</p>
                <label
                  v-for="service in services.filter(s => s.category === category.id)"
                  :key="service.slug"
                  class="booking-option"
                >
                  <input
                    v-model="selectedSlug"
                    type="radio"
                    name="booking-service"
                    :value="service.slug"
                    @change="trackEvent('booking_service')"
                  >
                  <span class="booking-option-name">{{ service.name }}</span>
                  <span class="booking-option-price">{{ formatPrice(service.price) }} ₽</span>
                </label>
              </div>
            </fieldset>

            <div v-else-if="step === 2" class="booking-step">
              <label class="booking-field">
                <span class="booking-field-label">Дата визита</span>
                <input v-model="date" type="date" :min="todayIso" :max="maxIso" >
              </label>

              <p class="booking-field-label">Время</p>
              <div v-if="date && slots.length" class="booking-slots">
                <button
                  v-for="slot in slots"
                  :key="slot"
                  type="button"
                  class="booking-slot"
                  :class="{ 'booking-slot-active': time === slot }"
                  @click="time = slot; trackEvent('booking_datetime')"
                >
                  {{ slot }}
                </button>
              </div>
              <p v-else-if="date" class="booking-hint">
                На эту дату свободных стартов нет — выберите другую дату.
              </p>
              <p v-else class="booking-hint">Выберите дату — покажем свободное время.</p>

              <p class="booking-note">
                Слот не резервируется автоматически: мастер подтвердит время.
              </p>
            </div>

            <div v-else class="booking-step">
              <label class="booking-field">
                <span class="booking-field-label">Ваше имя</span>
                <input
                  v-model="name"
                  type="text"
                  autocomplete="name"
                  placeholder="Как к вам обращаться?"
                >
              </label>
              <label class="booking-field">
                <span class="booking-field-label">Телефон</span>
                <input
                  v-model="phone"
                  type="tel"
                  autocomplete="tel"
                  inputmode="tel"
                  placeholder="+7 (___) ___-__-__"
                >
              </label>
              <label class="booking-field">
                <span class="booking-field-label">Комментарий — необязательно</span>
                <textarea
                  v-model="comment"
                  rows="2"
                  placeholder="Например: интересует чистка для подростка"
                />
              </label>
              <label class="booking-consent">
                <input v-model="consent" type="checkbox" >
                <span>
                  Согласен(а) на обработку персональных данных согласно
                  <NuxtLink
                    to="/politika-konfidencialnosti"
                    class="booking-consent-link"
                    target="_blank"
                  >
                    политике конфиденциальности
                  </NuxtLink>
                </span>
              </label>
            </div>
          </div>

          <div v-else class="booking-success">
            <span class="booking-success-icon"><UIcon name="check" :size="26" /></span>
            <p class="booking-success-title">Заявка сформирована</p>
            <p class="booking-success-text">
              Открыли {{ sentChannel }} — отправьте сообщение, и мастер подтвердит время
              (обычно в течение часа в рабочее время 10:00–20:00).
            </p>
            <UButton variant="outline" @click="downloadSelected">
              Добавить визит в календарь
            </UButton>
            <UButton variant="ghost" @click="closeBooking">Готово</UButton>
          </div>

          <footer v-if="!sent" class="booking-footer">
            <div class="booking-footer-nav">
              <UButton v-if="step > 1" variant="ghost" @click="step--">Назад</UButton>
              <UButton v-if="step < 3" :disabled="!stepValid" @click="step++">Далее</UButton>
            </div>
            <template v-if="step === 3">
              <UButton :disabled="!submitValid" @click="submit('whatsapp')">
                <UIcon name="whatsapp" :size="16" />
                Отправить в WhatsApp
              </UButton>
              <UButton
                v-if="telegramLink"
                variant="outline"
                :disabled="!submitValid"
                @click="submit('telegram')"
              >
                <UIcon name="telegram" :size="16" />
                Telegram
              </UButton>
            </template>
            <p class="booking-alt">
              Или позвоните:
              <a :href="`tel:${business.phone.tel}`">{{ business.phone.display }}</a>
            </p>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.booking-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: var(--space-3);
  background: rgb(31 59 56 / 45%);
  backdrop-filter: blur(4px);
}

.booking-dialog {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 540px;
  max-height: calc(100dvh - 2 * var(--space-3));
  padding-bottom: calc(var(--space-2) + env(safe-area-inset-bottom));
  background: var(--c-bg);
  border-radius: var(--radius-l) var(--radius-l) 0 0;
  box-shadow: var(--shadow-card-hover);
  overflow-y: auto;
}

.booking-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-4) 0;
}

.booking-title {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.booking-close {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: var(--c-accent-light);
  color: var(--c-accent-deep);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.booking-steps {
  display: flex;
  gap: var(--space-2);
  margin: var(--space-3) var(--space-4) 0;
  padding: 0;
  list-style: none;
}

.booking-steps li {
  flex: 1;
  padding: 0.35rem 0.5rem;
  border-radius: 999px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  text-align: center;
}

.booking-steps-active {
  background: var(--c-accent-light);
  border-color: var(--c-accent);
  color: var(--c-accent-deep);
  font-weight: 600;
}

.booking-body {
  padding: var(--space-4);
}

.booking-step {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  border: none;
}

.booking-group-title {
  margin-top: var(--space-2);
  color: var(--c-accent-dark);
  font-weight: 600;
  font-size: var(--fs-small);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.booking-option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 48px;
  padding: var(--space-2) var(--space-3);
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  cursor: pointer;

  input {
    accent-color: var(--c-accent-dark);
  }

  &:has(input:checked) {
    border-color: var(--c-accent-dark);
    background: var(--c-accent-light);
  }
}

.booking-option-name {
  flex: 1;
  font-size: var(--fs-small);
  font-weight: 500;
}

.booking-option-price {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--c-accent-deep);
  font-size: var(--fs-small);
  white-space: nowrap;
}

.booking-field {
  display: grid;
  gap: var(--space-1);
}

.booking-field-label {
  font-weight: 600;
  font-size: var(--fs-small);
}

.booking-field input,
.booking-field textarea {
  min-height: 48px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-m);
  background: var(--c-surface);
  color: var(--c-text);
  font: inherit;
}

.booking-slots {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-2);
}

.booking-slot {
  min-height: 44px;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-s);
  background: var(--c-surface);
  color: var(--c-text);
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.booking-slot-active {
  background: var(--c-accent-dark);
  border-color: var(--c-accent-dark);
  color: #fff;
  font-weight: 600;
}

.booking-hint,
.booking-note {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.6;
}

.booking-note {
  padding: var(--space-2) var(--space-3);
  background: var(--c-accent-light);
  border-radius: var(--radius-s);
  color: var(--c-accent-deep);
}

.booking-consent {
  display: flex;
  gap: var(--space-2);
  align-items: flex-start;
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  line-height: 1.5;

  input {
    margin-top: 3px;
    accent-color: var(--c-accent-dark);
  }
}

.booking-consent-link {
  color: var(--c-accent-dark);
}

.booking-success {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  padding: var(--space-6) var(--space-4);
  text-align: center;
}

.booking-success-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--c-accent-light);
  color: var(--c-accent-dark);
}

.booking-success-title {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.booking-success-text {
  max-width: 26rem;
  color: var(--c-text-muted);
  line-height: 1.7;
}

.booking-footer {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4) var(--space-4);
  border-top: 1px solid var(--c-border);
}

.booking-footer-nav {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
}

.booking-alt {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  text-align: center;
}

.booking-fade-enter-active,
.booking-fade-leave-active {
  transition: opacity var(--dur-base) var(--ease-out);
}

.booking-fade-enter-from,
.booking-fade-leave-to {
  opacity: 0;
}

@media (width >= 560px) {
  .booking-overlay {
    align-items: center;
  }

  .booking-dialog {
    border-radius: var(--radius-l);
  }
}
</style>
