# letizia — read this first

The site of Letizia Mancini (chinesiologa clinica e personal trainer, Trento,
Rovereto, Lavis, online): **letiziamancini.it**, live for now as the GitHub Pages
preview https://fora00.github.io/letizia-website/ (repo `Fora00/letizia-website`,
**public**). A standalone repo built from the **website factory**: everything
needed to install, check and build is inside this folder.

| Folder | What |
|---|---|
| `site/` | The Astro site (package `letizia`). Pages: `src/i18n/routes.ts` + `src/views/`; copy: `src/i18n/` as `[it, en]` tuples. |
| `vendor/` | **Copied from the factory by `pnpm sync letizia` — never edit here.** `@factory/common`, `@factory/design-system`, `tsconfig.base.json`, the factory's CONVENTIONS and DECISIONS. |
| `ispiration/` | Photos supplied by Letizia. Read-only reference: copy into `site/src/assets/` to use one. |
| `scripts/` | `precommit.sh` (the git hook). The a11y gate is the factory's `vendor/scripts/a11y.mjs`. |
| `plan/` | This project's memory between sessions (git-ignored): ROADMAP (with the **values filter**), RESUME, DECISIONS. |

## At the start of every session

1. Read `plan/ROADMAP.md`: the header is the current state, then the **values filter** — every change must pass it (no aggressive marketing, no urgency, no dark patterns).
2. Read `plan/RESUME.md`, then `vendor/plan/CONVENTIONS.md` before writing code — the factory's rules apply here too.
3. Run `pnpm vendor:check`: if `vendor/` was edited by hand, stop and say so.

## Commands

`pnpm install` · `pnpm dev` (port 3000) · `pnpm check` · `pnpm build` · `pnpm a11y [--base /letizia-website/] [--only light|dark]` ·
`pnpm fetch-posts` (Substack → `site/src/data/newsletter-posts.json`) · `pnpm vendor:check`.
pnpm only, never npm/yarn. The pre-commit hook runs vendor check, check, build and a11y.

## Shared code

A change to `vendor/` is a change to the factory: make it in the factory repo
(`common/` or `design-system/`), then run `pnpm sync letizia` there and `pnpm install`
here if a package.json changed. An edit made directly in `vendor/` is reported as
drift and blocks the next sync.

## At the end of every session

1. Prepend a session block to `plan/RESUME.md` (same template, newest first, max **5** blocks; older ones collapse into `## Archive`).
2. Update the three-line header of `plan/ROADMAP.md`.
3. A choice a future session might reverse → append to `plan/DECISIONS.md`.

## Never

- Edit `vendor/` (see above) or anything under `ispiration/`.
- Push, or flip the preview to indexable, without the user saying so: the GitHub Pages copy is what people use today.
- Add client JS beyond what is already there (theme toggle, menu, fade-in, cookie notice) without a decision.
