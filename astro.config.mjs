// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const staging =
  (process.env.PUBLIC_SITE_MODE || "").toLowerCase() === "staging" ||
  (process.env.PUBLIC_SITE_MODE || "").toLowerCase() === "preview";

export default defineConfig({
  site: "https://rac-mart.com",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // Staging must not emit a public sitemap (SEO isolation).
  integrations: staging
    ? []
    : [
        sitemap({
          i18n: {
            defaultLocale: "es",
            locales: {
              es: "es",
              en: "en",
            },
          },
        }),
      ],
});
