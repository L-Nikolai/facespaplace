<script setup lang="ts">
// Контакты (CONTEXT §4): NAP, часы, карта по клику — фасад экономит ~1 МБ JS при загрузке.
const business = useBusinessInfo();
const { telLink, maxPhone, telegramChat, bookMessage, maxChat, track } =
  useContacts();

const mapLoaded = ref(false);
const mapSrc = "https://yandex.ru/map-widget/v1/?ll=37.763764%2C55.630980&z=17";
</script>

<template>
  <section id="kontakty" class="section contacts">
    <div class="container contacts__grid">
      <div v-reveal class="contacts__info">
        <p class="section-kicker">Контакты</p>
        <h2>Как меня найти</h2>

        <ul class="contacts__list">
          <li>
            <UIcon name="pin" :size="18" />
            <div>
              <p>{{ business.address.city }}, {{ business.address.street }}</p>
              <p class="contacts__muted">
                {{ business.address.district }} · м.
                {{ business.address.metro }} ·
                {{ business.address.metroDistanceM }} м пешком
              </p>
            </div>
          </li>
          <li>
            <UIcon name="phone" :size="18" />
            <div>
              <p>
                <a :href="telLink">{{ business.phone.display }}</a> — звонки и
                Telegram
              </p>
              <p class="contacts__muted">
                <a :href="`tel:${maxPhone.tel}`">{{ maxPhone.display }}</a> —
                чат MAX
              </p>
            </div>
          </li>
          <li>
            <UIcon name="clock" :size="18" />
            <div>
              <p>{{ business.hours.text }}</p>
              <p class="contacts__muted">
                Запись — по телефону и в мессенджерах
              </p>
            </div>
          </li>
          <li>
            <UIcon name="shield" :size="18" />
            <div>
              <p>Парковка рядом, включая места для МГН</p>
              <p class="contacts__muted">
                Оплата: {{ business.payment.join(" или ") }}
              </p>
            </div>
          </li>
        </ul>

        <div class="contacts__actions">
          <UButton :href="telLink" @click="track('click_call')">
            <UIcon name="phone" :size="16" />
            Позвонить
          </UButton>
          <UButton
            variant="outline"
            :href="telegramChat(bookMessage())"
            target="_blank"
            rel="noopener"
            @click="track('click_book_telegram')"
          >
            <UIcon name="telegram" :size="16" />
            Telegram
          </UButton>
          <UButton
            variant="outline"
            :href="maxChat"
            target="_blank"
            rel="noopener"
            @click="track('click_book_max')"
          >
            <UIcon name="max" :size="16" />
            MAX
          </UButton>
          <UButton
            variant="ghost"
            :href="business.links.yandexMaps"
            target="_blank"
            rel="noopener"
          >
            Яндекс.Карты
          </UButton>
        </div>
      </div>

      <div v-reveal="100" class="contacts__map">
        <button
          v-if="!mapLoaded"
          class="contacts__map-facade"
          type="button"
          @click="mapLoaded = true"
        >
          <UIcon name="pin" :size="28" />
          <span class="contacts__map-title">Показать карту</span>
          <span class="contacts__map-hint">
            {{ business.address.city }}, {{ business.address.street }}
          </span>
        </button>
        <iframe
          v-else
          class="contacts__map-frame"
          :src="mapSrc"
          title="Карта: FaceSpaPlace на Яндекс.Картах"
          loading="lazy"
          allowfullscreen
        />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.contacts {
  background: var(--c-surface);
  margin-top: 16px;
}

.contacts__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

.contacts__list {
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-4);
}

.contacts__list li {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
}

.contacts__list svg {
  margin-top: 3px;
  color: var(--c-accent-dark);
  flex-shrink: 0;
}

.contacts__muted {
  color: var(--c-text-muted);
  font-size: var(--fs-small);
  margin-top: 2px;
}

.contacts__actions {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-5);
}

.contacts__actions :deep(.u-button) {
  justify-self: start;
}

.contacts__map {
  min-height: 280px;
}

.contacts__map-facade {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  width: 100%;
  min-height: 280px;
  padding: var(--space-5);
  border: 1px dashed var(--c-accent);
  border-radius: var(--radius-l);
  background:
    radial-gradient(70% 80% at 50% 20%, rgb(79 179 169 / 10%), transparent 70%),
    var(--c-accent-light);
  color: var(--c-accent-deep);
  font-family: var(--font-body);
  font-weight: 600;
  cursor: pointer;
  transition: box-shadow var(--dur-fast) var(--ease-out);
}

.contacts__map-facade:hover {
  box-shadow: var(--shadow-card-hover);
}

.contacts__map-title {
  font-size: var(--fs-body);
}

.contacts__map-hint {
  font-weight: 400;
  font-size: var(--fs-small);
  color: var(--c-text-muted);
}

.contacts__map-frame {
  width: 100%;
  min-height: 320px;
  height: 100%;
  border: none;
  border-radius: var(--radius-l);
}

@media (min-width: 880px) {
  .contacts__grid {
    grid-template-columns: minmax(320px, 480px) 1fr;
    gap: var(--space-6);
    align-items: stretch;
  }

  .contacts__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  .contacts__map,
  .contacts__map-facade,
  .contacts__map-frame {
    min-height: 380px;
  }
}
</style>
