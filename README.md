# letiziamancini.it

Sito di Letizia Mancini — chinesiologa clinica e personal trainer a Trento e Rovereto.

Static site: **Astro 7 + Tailwind CSS 4**, built from the website factory: shared SEO, i18n
and JSON-LD come from `@factory/common`, tokens from `@factory/design-system` (both in
`vendor/`, written by `pnpm sync letizia` in the factory — never edit them here).
Deployed to GitHub Pages by `.github/workflows/deploy.yml` (push to `main`, manual, or weekly
cron — the cron keeps newsletter posts fresh).

## Commands (pnpm only)

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server on `localhost:3000` (LAN-exposed via `--host`) |
| `pnpm check` | Type-check (`astro check` + the vendored packages) |
| `pnpm build` | Production build to `site/dist/` |
| `pnpm a11y [--base /x/]` | WCAG AA gate (pa11y, the factory's `vendor/scripts/a11y.mjs`) over every built page, light and dark |
| `pnpm fetch-posts` | Refresh `site/src/data/newsletter-posts.json` from the Substack RSS feed |
| `pnpm vendor:check` | Fails if `vendor/` was edited by hand |

## Structure

- `site/src/site.config.ts` — the single source for name, domain, locales, links (feeds `<Seo>`, JSON-LD, robots, sitemap)
- `site/src/layouts/LayoutV5.astro` — `<Seo>` + one JSON-LD `@graph` (LocalBusiness, WebSite, Person, breadcrumbs), theme init, skip-link
- `site/src/i18n/routes.ts` + `site/src/views/` — every page in both languages via `src/pages/[...slug].astro`
- `site/src/i18n/` — copy as `[italiano, english]` tuples; `utils.ts` wraps the factory's `defineI18n`
- `site/src/styles/global.css` — design-system theme + Letizia's palette (verde, blu, avorio, terracotta)
- `site/public/llms.txt` — entity summary for AI search engines

## Note

Letizia's positioning rejects aggressive marketing (no urgency, popups, dark patterns).
Every change must pass the values filter at the top of `plan/ROADMAP.md`.
