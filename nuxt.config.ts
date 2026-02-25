// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxt/ui", "nuxt-toast", "@pinia/nuxt"],
  ssr: true,
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL,
      appName: process.env.NUXT_PUBLIC_APP_NAME,
    },
  },
  devtools: {
    enabled: true,
  },
  css: [
    "~/assets/css/main.css",
    "remixicon/fonts/remixicon.css",
    "~/assets/css/theme.css",
  ],

  vite: {
    server: {
      host: "0.0.0.0", // گوش دادن روی همه اینترفیس‌ها
      port: 3030, // پورت Dev
      strictPort: true,
      allowedHosts: ["devnuxt.kharazmi.com"], // دامنه ای که میخوای اجازه بده
      hmr: {
        host: "devnuxt.kharazmi.com", // ← دقیقا همون چیزی که مرورگر باز می‌کنه
        port: 3030,
        protocol: "ws", // چون صفحه HTTP باز می‌کنه
      },
    },
    plugins: [tailwindcss()],
  },

  routeRules: {
    "/": { prerender: true },
  },

  compatibilityDate: "2025-01-15",

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
});
