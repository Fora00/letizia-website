/**
 * Internal links must respect Astro's `base`: on the GitHub Pages preview the
 * site lives at `/letizia-website/`. Use this for every root-relative href or
 * src; never for absolute URLs or `#fragment` links. Same helper as amarti and
 * annina (CONVENTIONS → "Internal links go through url()").
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path: string) => `${base}${path}`;

/**
 * A preview build (`PUBLIC_DEMO=1`): noindex on every page, robots
 * `Disallow: /`, no sitemap. Set by the GitHub workflow until the real domain
 * is live.
 */
export const isDemo = import.meta.env.PUBLIC_DEMO === "1";
