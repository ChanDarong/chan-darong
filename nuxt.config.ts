// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ['@nuxtjs/sitemap', '@nuxt/fonts', '@nuxt/icon/module', '@nuxt/image', '@nuxt/eslint', '@nuxt/content', 'nuxt-studio', '@comark/vue'],
  site: {
    url: 'https://chan-darong.vercel.app',
  },
  sitemap: {
    zeroRuntime: true,
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: 'https://chan-darong.vercel.app',
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
