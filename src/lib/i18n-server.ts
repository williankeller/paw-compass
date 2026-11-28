// Locale access for Server Components. The locale comes from the [lang] root
// segment through next/root-params, so pages and components can call
// getI18n() without the locale being passed down as a prop.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_INFO,
  localeFromSegment,
  localizePath,
  type Locale,
} from "./i18n";
import { getMessages } from "./messages";

export async function getLocale(): Promise<Locale> {
  const locale = localeFromSegment(await lang());
  if (!locale) notFound();
  return locale;
}

export async function getI18n() {
  const locale = await getLocale();
  return {
    locale,
    t: getMessages(locale),
    /** Localized URL for an English path like "/foods". */
    href: (path: string) => localizePath(locale, path),
  };
}

/**
 * Canonical URL and hreflang alternates for a page, given its English path.
 * Spread the result into a page's metadata.
 */
export function localeAlternates(
  locale: Locale,
  path: string,
): Pick<Metadata, "alternates" | "openGraph"> {
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [l, localizePath(l, path)]),
  );
  languages["x-default"] = localizePath(DEFAULT_LOCALE, path);
  return {
    alternates: { canonical: localizePath(locale, path), languages },
    openGraph: { locale: LOCALE_INFO[locale].ogLocale },
  };
}
