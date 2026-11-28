// Locales the site serves, and the helpers that map them to URLs.
//
// English is the default and keeps the unprefixed URLs (/foods/chocolate).
// Every other locale lives under its own prefix (/pt-br/foods/chocolate).
// Internally every page sits under app/[lang]/, and src/proxy.ts rewrites
// unprefixed English URLs to the "en" segment.
//
// English is also the source language: every content entry must have an
// en.json, and other locales fall back to it per entry until translated.
//
// Client-safe: no server-only imports.

export const LOCALES = ["en", "pt-BR"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie that remembers a language picked in the switcher. */
export const LOCALE_COOKIE = "pawcompass-locale";

export const LOCALE_INFO: Record<
  Locale,
  {
    /** The [lang] URL segment. */
    segment: string;
    /** Name of the language, written in that language. */
    label: string;
    /** Flag shown in the language switcher. */
    flag: "us" | "br";
    /** OpenGraph locale. */
    ogLocale: string;
  }
> = {
  en: { segment: "en", label: "English", flag: "us", ogLocale: "en_US" },
  "pt-BR": { segment: "pt-br", label: "Português (Brasil)", flag: "br", ogLocale: "pt_BR" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** The locale for a [lang] URL segment, or null if it is not one we serve. */
export function localeFromSegment(segment: string): Locale | null {
  const lower = segment.toLowerCase();
  return LOCALES.find((l) => LOCALE_INFO[l].segment === lower) ?? null;
}

/**
 * Public URL path of `path` (an English, unprefixed path like "/foods") in
 * `locale`. Hash and query strings are preserved.
 */
export function localizePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  const prefix = `/${LOCALE_INFO[locale].segment}`;
  return path === "/" || path === "" ? prefix : prefix + path;
}

/**
 * Splits a public pathname into its locale prefix and the unprefixed path.
 * "/pt-br/foods" -> { locale: "pt-BR", path: "/foods" }
 * "/foods"       -> { locale: null, path: "/foods" }
 */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  const locale = localeFromSegment(first);
  if (!locale) return { locale: null, path: pathname || "/" };
  return { locale, path: `/${rest.join("/")}` };
}

/**
 * Picks the best locale for an Accept-Language header, falling back to
 * English. Any Portuguese variant (pt, pt-BR, pt-PT) maps to pt-BR, the only
 * Portuguese we have.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number(q.slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality, index };
    })
    .filter((r) => r.tag && r.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (base === "en") return "en";
    if (base === "pt") return "pt-BR";
  }
  return DEFAULT_LOCALE;
}

/** Replaces {name} placeholders in a message. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Upper-cases the first letter, for sentences that start with a placeholder. */
export function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}
