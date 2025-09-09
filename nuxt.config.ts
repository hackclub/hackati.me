import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ['~/assets/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Hackatime',
      meta: [
        { name: 'description', content: 'Hackatime - Time tracking for developers' },
      ],
    },
  },
});