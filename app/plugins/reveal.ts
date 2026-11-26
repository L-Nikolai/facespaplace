/**
 * Директива v-reveal — мягкое появление блоков при скролле (CONTEXT §5).
 * Использование: <div v-reveal> или <div v-reveal="120"> (задержка, мс).
 * Не вешать на LCP-элементы (hero) — отложенное появление портит метрику.
 * При prefers-reduced-motion анимации отключены (CONTEXT §5).
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    // SSR: директива без серверных эффектов
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      el.classList.add('reveal')
      if (typeof binding.value === 'number') {
        el.style.transitionDelay = `${binding.value}ms`
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            el.classList.add('reveal-visible')
            observer.disconnect()
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      )
      observer.observe(el)
    },
  })
})
