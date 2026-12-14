<script setup lang="ts">
// Контент страницы услуги: breadcrumb, цена-якорь, что входит / кому подойдёт, related.
import { serviceCategories } from '~/constants/services'
import { serviceDetails } from '~/constants/serviceDetails'
import type { Service } from '~/types/service'

const props = defineProps<{
  service: Service
  related: Service[]
}>()

const { telegramChat, bookMessage, maxChat, track } = useContacts()
const { bookClick } = useContactSheet()

const category = computed(() =>
  serviceCategories.find((category) => category.id === props.service.category),
)

const detail = computed(() => serviceDetails[props.service.slug])

const bookLink = computed(() => telegramChat(bookMessage(props.service.name)))

const breadcrumbs = computed(() => [
  { name: 'Главная', to: '/' },
  { name: 'Услуги и цены', to: '/uslugi' },
  { name: props.service.name },
])
</script>

<template>
  <section class="service-page section">
    <div class="container">
      <UBreadcrumbs :items="breadcrumbs" />

      <header class="service-page-header">
        <p class="section-kicker">{{ category?.name }}</p>
        <h1 class="service-page-title">{{ props.service.name }}</h1>
        <p class="service-page-lead">{{ props.service.shortDescription }}</p>

        <div class="service-page-pricing">
          <span v-if="props.service.price != null" class="service-page-price">
            {{ formatPrice(props.service.price) }} ₽
          </span>
          <span v-else class="service-page-price">Номинал на ваш выбор</span>
          <UBadge v-if="props.service.durationMin" tone="accent">
            <UIcon name="clock" :size="13" />
            {{ formatDuration(props.service.durationMin) }}
          </UBadge>
        </div>

        <div v-if="detail?.includes?.length || detail?.goodFor?.length" class="service-page-columns">
          <div v-if="detail?.includes?.length" v-reveal class="service-page-block">
            <h2>Что входит</h2>
            <ul class="service-page-list">
              <li v-for="item in detail.includes" :key="item">
                <UIcon name="check" :size="16" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div v-if="detail?.goodFor?.length" v-reveal="80" class="service-page-block">
            <h2>Кому подойдёт</h2>
            <ul class="service-page-list">
              <li v-for="item in detail.goodFor" :key="item">
                <UIcon name="check" :size="16" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <div v-if="detail?.after?.length" v-reveal="120" class="service-page-block">
          <h2>Ощущения после</h2>
          <ul class="service-page-list">
            <li v-for="item in detail.after" :key="item">
              <UIcon name="check" :size="16" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <p v-if="detail?.note" v-reveal class="service-page-note">
          <UIcon name="shield" :size="18" />
          {{ detail.note }}
        </p>

        <p class="service-page-disclaimer">
          Имеются противопоказания — необходима консультация специалиста.
          Стерильность и одноразовые расходные материалы — на каждой процедуре.
        </p>

        <div class="service-page-actions">
          <UButton
            size="lg"
            :href="bookLink"
            target="_blank"
            rel="noopener"
            @click="bookClick($event, 'click_book_telegram', props.service.name)"
          >
            Записаться на приём
          </UButton>
          <UButton
            variant="outline"
            size="lg"
            :href="maxChat"
            target="_blank"
            rel="noopener"
            @click="track('click_book_max')"
          >
            <UIcon name="max" :size="18" />
            Записаться в MAX
          </UButton>
        </div>

        <div v-if="props.related.length" class="service-page-related">
          <h2>Другие услуги</h2>
          <ul class="service-page-related-grid">
            <li v-for="item in props.related" :key="item.slug">
              <NuxtLink :to="`/uslugi/${item.slug}`" class="service-page-related-card">
                <span class="service-page-related-name">{{ item.name }}</span>
                <span class="service-page-related-price">
                  {{ item.price != null ? `${formatPrice(item.price)} ₽` : 'Номинал' }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </header>
    </div>
  </section>
</template>
