<script setup lang="ts">
// Страница услуги (CONTEXT §4/§9): SEO-мета из constants, JSON-LD Service+Offer+BreadcrumbList.
import { services, serviceCategories } from '~/constants/services'

const route = useRoute()
const business = useBusinessInfo()

const service = services.find((item) => item.slug === route.params.slug)

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Услуга не найдена' })
}

const category = serviceCategories.find((item) => item.id === service.category)
const related = services
  .filter((item) => item.category === service.category && item.slug !== service.slug)
  .slice(0, 3)

const site = useSiteConfig()
const basePath = useRuntimeConfig().app.baseURL
const pageUrl = `${site.url}${basePath}uslugi/${service.slug}`

useSeoMeta({
  title: service.seoTitle,
  description: service.seoDescription,
  ogTitle: service.seoTitle,
  ogDescription: service.seoDescription,
})

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDescription,
    serviceType: category?.name,
    areaServed: 'Москва',
    provider: {
      '@type': 'MedicalClinic',
      name: business.name,
      telephone: business.phone.tel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.address.street,
        addressLocality: business.address.city,
        addressCountry: 'RU',
      },
      url: 'https://facespaplace.ru',
    },
    offers: {
      '@type': 'Offer',
      ...(service.price != null ? { price: service.price } : {}),
      priceCurrency: 'RUB',
      url: pageUrl,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${site.url}${basePath}` },
      { '@type': 'ListItem', position: 2, name: 'Услуги и цены', item: `${site.url}${basePath}uslugi` },
      { '@type': 'ListItem', position: 3, name: service.name, item: pageUrl },
    ],
  },
]

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
})
</script>

<template>
  <main>
    <ServiceDetail :service="service" :related="related" />
  </main>
</template>
