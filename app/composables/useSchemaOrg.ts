import { businessInfo } from '~/constants/business'
import { services } from '~/constants/services'

/**
 * JSON-LD MedicalClinic (CONTEXT §9): адрес, geo, часы, телефон, цены, sameAs.
 * Одна разметка на весь сайт (layout). Валидация: Яндекс.Вебмастер + Rich Results Test.
 */
export function useSchemaOrg() {
  const business = businessInfo
  const site = useSiteConfig()
  const basePath = useRuntimeConfig().app.baseURL

  const clinic = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: business.name,
    description: business.tagline,
    url: `${site.url}${basePath}`,
    telephone: business.phone.tel,
    priceRange: '500–3900 ₽',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: 'Москва',
      addressCountry: 'RU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.address.geo.lat,
      longitude: business.address.geo.lng,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
    // Рейтинг с Яндекс.Карт — числа из rating.generated.json (актуализируются при сборках)
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: business.rating.value,
      ratingCount: business.rating.count,
      reviewCount: business.rating.reviewsCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [business.links.yandexMaps],
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.name },
      price: service.price,
      priceCurrency: 'RUB',
    })),
  }

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(clinic),
      },
    ],
  })
}
