import { defineSiteConfig } from "@factory/common";
import { social } from "./constants/socials";

/**
 * Where the build is served from. `https://letiziamancini.it` is the real
 * domain; until it is pointed at the site, the live copy is the GitHub Pages
 * preview, whose workflow sets `SITE_ORIGIN=https://fora00.github.io` (and
 * `SITE_BASE=/letizia-website/`). Unlike amarti's placeholder, that preview is
 * what people actually share, so its canonical and og:image must resolve
 * there (plan/DECISIONS.md 2026-12-01).
 */
const origin = globalThis.process?.env?.SITE_ORIGIN || "https://letiziamancini.it";

export const site = defineSiteConfig({
  name: "Letizia Mancini",
  siteUrl: origin,
  description:
    "Letizia Mancini, chinesiologa clinica e personal trainer a Trento, Rovereto e Lavis, anche online. Contattami per un percorso di allenamento personalizzato.",

  // Same wording as meta.default_description in i18n/translations.ts.
  descriptions: {
    en: "Letizia Mancini, clinical kinesiologist and personal trainer in Trento, Rovereto and Lavis, Italy, also online. Get in touch for a personalised training programme.",
  },

  locales: {
    default: "it",
    supported: ["it", "en"],
  },

  organization: {
    name: "Letizia Mancini — Chinesiologa Clinica",
    logo: "/apple-touch-icon.png",
  },

  // Per-page cards come from src/pages/og/[slug].png.ts; this is the fallback.
  defaultImage: {
    src: "/images/og-image.jpg",
    alt: "Letizia Mancini, chinesiologa clinica e personal trainer a Trento, Rovereto e Lavis",
  },

  themeColor: "#000a2d",

  newsletter: {
    provider: "substack",
    subscribeUrl: "https://tadamove.substack.com/subscribe",
    homeUrl: "https://tadamove.substack.com/",
  },

  links: [
    { label: "Instagram", url: social.instagram },
    { label: "Facebook", url: social.facebook },
    { label: "LinkedIn", url: social.linkedin },
  ],
});

/** Every page is published in both languages (src/i18n/routes.ts). */
export const builtLocales = ["it", "en"] as const;
