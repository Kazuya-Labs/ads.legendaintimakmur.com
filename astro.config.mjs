// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import sanity from "@sanity/astro";

// Baca .env untuk nilai project Sanity (build-time).
const env = loadEnv(process.env.NODE_ENV || "production", process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  site: "https://ads.legendaintimakmur.com",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sanity({
      projectId: env.PUBLIC_SANITY_PROJECT_ID || "5rqwe2bq",
      dataset: env.PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2026-01-01",
      // Build statis: ambil data terbaru langsung dari API, bukan CDN cache.
      useCdn: false,
      // Admin panel Sanity Studio di https://ads.legendaintimakmur.com/admin
      studioBasePath: "/admin",
      injectTypes: true,
    }),
    react(),
    icon(),
    sitemap({
      // Panel admin dan halaman 404 tidak boleh masuk sitemap.
      filter: (page) => !page.includes("/admin") && !page.endsWith("/404/"),
    }),
  ],
});
