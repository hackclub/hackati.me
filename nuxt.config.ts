import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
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