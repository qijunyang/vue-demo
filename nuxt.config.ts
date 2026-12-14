export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // builder: '@nuxt/vite-builder',
  modules: ['@pinia/nuxt'],
  css: ['~/assets/main.css'],
  routeRules: {
    '/': { redirect: '/ssg' },
    '/ssg': { prerender: true },
    '/ssr': { ssr: true },
    '/csr': { ssr: false },
  },
})
