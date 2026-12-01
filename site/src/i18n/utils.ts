// Routing and translation for the site, on top of @factory/common's defineI18n.
//
// Copy is authored as [italiano, english] tuples next to each other in ./translations.ts
// (and ./pages/*.ts) rather than as one JSON file per locale: a two-language site with
// long structured copy (FAQ lists, service cards) is easier to keep in step that way
// (plan/DECISIONS.md 2026-12-01). The tuples are turned into per-locale dictionaries
// here, so plain strings go through the factory's translator (default-locale fallback,
// missing-key warning) and every URL through its localizePath / getAlternates.
import { defineI18n, normalizePath, type Dictionary } from '@factory/common';
import { site } from '../site.config';
import { url } from '../lib/path';
import { translations } from './translations';
import { routes } from './routes';

export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'it';

type Paths<T> = {
  [K in keyof T & string]: T[K] extends readonly string[] ? K : `${K}.${Paths<T[K]>}`;
}[keyof T & string];
export type TranslationKey = Paths<typeof translations>;

const isLeaf = (node: unknown): node is readonly string[] =>
  Array.isArray(node) && node.length === languages.length && node.every((v) => typeof v === 'string');

// Recursively turns every [it, en] tuple into the string for `lang`.
function localize(node: any, lang: Lang): any {
  if (isLeaf(node)) return node[languages.indexOf(lang)] || node[languages.indexOf(defaultLang)];
  if (Array.isArray(node)) return node.map((n) => localize(n, lang));
  if (node && typeof node === 'object') {
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, localize(v, lang)]));
  }
  return node;
}

/** One dictionary per locale. An empty English string is left out, so it falls back to Italian. */
function dictionary(node: any, lang: Lang): Dictionary {
  const out: Dictionary = {};
  for (const [key, value] of Object.entries(node)) {
    if (isLeaf(value)) {
      const text = value[languages.indexOf(lang)];
      if (text) out[key] = text;
    } else if (value && typeof value === 'object') {
      out[key] = dictionary(value, lang);
    }
  }
  return out;
}

export const i18n = defineI18n({
  config: site,
  dictionaries: Object.fromEntries(languages.map((l) => [l, dictionary(translations, l)])),
});

// Routes (language-neutral, Italian slugs, trailing slash) that exist in each language.
// Derived from ./routes.ts: every page is built in every language.
export const translatedRoutes: Record<Lang, string[]> = Object.fromEntries(
  languages.map((l) => [l, routes.map((r) => r.route as string)])
) as Record<Lang, string[]>;

const linkClass = 'text-accent-text dark:text-accent-dark font-semibold hover:underline';

export function useTranslations(lang: Lang) {
  const translate = i18n.useTranslations(lang);
  const get = (key: string): any => {
    let node: any = translations;
    for (const part of key.split('.')) node = node?.[part];
    return node;
  };

  /** One string: t('navbar.button_cta') */
  const t = (key: TranslationKey): string => translate(key);

  /** A whole branch (object or list of objects) localized: t.group('home.faqs') */
  t.group = (key: string): any => localize(get(key), lang);

  /**
   * String that may contain HTML, for `set:html`. `<a href="@/cosa-offro">` is rewritten to the
   * localized route and gets the standard link style.
   */
  t.html = (key: TranslationKey): string =>
    t(key).replace(/<a href="@(\/[^"]*)">/g, (_, route) => `<a href="${localizedHref(route, lang)}" class="${linkClass}">`);

  return t;
}

/** Language and language-neutral route ('/chi-sono/') of a pathname, base path or not. */
export function parsePath(pathname: string): { lang: Lang; route: string } {
  const { locale, path } = i18n.stripLocale(pathname);
  return { lang: locale as Lang, route: path };
}

const has = (lang: Lang, route: string) => translatedRoutes[lang].includes(normalizePath(route));

/** Link to a route in `lang`; falls back to the Italian page if it isn't translated yet. */
export function localizedHref(route: string, lang: Lang): string {
  return url(i18n.localizePath(route, has(lang, route) ? lang : defaultLang));
}

/** The same page in another language, or that language's home if it has no equivalent. */
export function switchHref(route: string, target: Lang): string {
  return url(i18n.localizePath(has(target, route) ? route : '/', target));
}

/** hreflang rows (absolute, x-default included) for the languages `route` exists in. */
export function alternates(route: string) {
  return i18n.getAlternates(route, languages.filter((l) => has(l, route)));
}
