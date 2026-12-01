// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { astroI18nConfig, sitemapI18nConfig, sitemapFilter } from "@factory/common";

import { site, builtLocales } from "./src/site.config.ts";

// No i18n `fallback`: every page is built in both languages by the catch-all
// src/pages/[...slug].astro, whose params already include `en/…`. With a
// fallback Astro treats those as Italian pages and adds `/en/en/…` redirect
// stubs (7 junk pages, caught by the a11y gate on 2026-12-01).
const { fallback: _unused, ...i18n } = astroI18nConfig(site);

export default defineConfig({
  // Both derived from src/site.config.ts. On GitHub Pages the workflow sets
  // SITE_ORIGIN and SITE_BASE ("/letizia-website/"); a real domain needs neither.
  site: site.siteUrl,
  base: process.env.SITE_BASE ?? "/",
  output: "static",
  i18n,

  integrations:
    // A preview build is noindex everywhere; a sitemap listing its URLs would contradict that.
    process.env.PUBLIC_DEMO === "1"
      ? []
      : [
          sitemap({
            i18n: sitemapI18nConfig(site, { locales: [...builtLocales] }),
            filter: sitemapFilter(site, [...builtLocales]),
          }),
        ],

  server: { port: 3000 },

  vite: {
    plugins: [tailwindcss()],
    // Mandatory: Vite externalises workspace deps by default, which breaks
    // `.astro` files imported from node_modules. See vendor/plan/CONVENTIONS.md.
    ssr: { noExternal: ["@factory/design-system", "@factory/common"] },
  },
});
