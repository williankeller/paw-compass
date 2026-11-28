// Locales the site can serve. English is the source language: every content
// entry must have an `en.json`. Other locales fall back to English per entry
// until a translation exists.
export const LOCALES = ["en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
