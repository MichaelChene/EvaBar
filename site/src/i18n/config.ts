export const defaultLocale = {
  code: "en",
  path: "",
  htmlLang: "en",
  ogLocale: "en_US",
  label: "English",
  shortLabel: "EN",
} as const;

export const locales = [
  defaultLocale,
  {
    code: "zh-cn",
    path: "zh-cn",
    htmlLang: "zh-CN",
    ogLocale: "zh_CN",
    label: "简体中文",
    shortLabel: "简中",
  },
  {
    code: "zh-tw",
    path: "zh-tw",
    htmlLang: "zh-TW",
    ogLocale: "zh_TW",
    label: "繁體中文",
    shortLabel: "繁中",
  },
  {
    code: "ja",
    path: "ja",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    label: "日本語",
    shortLabel: "JA",
  },
  {
    code: "ko",
    path: "ko",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    label: "한국어",
    shortLabel: "KO",
  },
  {
    code: "de",
    path: "de",
    htmlLang: "de",
    ogLocale: "de_DE",
    label: "Deutsch",
    shortLabel: "DE",
  },
  {
    code: "fr",
    path: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    label: "Français",
    shortLabel: "FR",
  },
  {
    code: "es",
    path: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    label: "Español",
    shortLabel: "ES",
  },
  {
    code: "pt-br",
    path: "pt-br",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    label: "Português (Brasil)",
    shortLabel: "PT",
  },
  {
    code: "it",
    path: "it",
    htmlLang: "it",
    ogLocale: "it_IT",
    label: "Italiano",
    shortLabel: "IT",
  },
] as const;

export type Locale = (typeof locales)[number];
export type LocaleCode = Locale["code"];

/**
 * Builds a locale-aware path from the English canonical path. Passing
 * `/#download` returns `/de/#download` for German, while `/` stays `/de/`.
 */
export function sentenceJoin(locale: Locale): string {
  return locale.code === "ja" || locale.code === "zh-cn" || locale.code === "zh-tw" ? "" : " ";
}

export function localizedPath(locale: Locale, path: string): string {
  if (locale.code === defaultLocale.code) return path;

  const separator = path.search(/[?#]/);
  const pathname = separator === -1 ? path : path.slice(0, separator);
  const suffix = separator === -1 ? "" : path.slice(separator);
  const localizedPathname = pathname === "/" ? `/${locale.path}/` : `/${locale.path}${pathname}`;

  return `${localizedPathname}${suffix}`;
}

export function localizeHtml(html: string, locale: Locale): string {
  if (locale.code === defaultLocale.code) return html;

  return html.replace(/href="\/(?!\/)(?!images\/|_astro\/|favicon)/g, `href="/${locale.path}/`);
}
