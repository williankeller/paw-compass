// Language routing. Runs before every page request (see `config.matcher`).
//
//   /pt-br/...  served as is (Portuguese pages).
//   /en/...     redirected to the unprefixed URL, so English has one URL.
//   /...        English, unless the visitor prefers another language we
//               serve: first a language picked in the switcher (cookie), then
//               the browser's Accept-Language. Those visitors are redirected
//               to the prefixed URL; everyone else is rewritten internally to
//               the "en" segment without changing the URL.
//
// Search engines send no Accept-Language (or English), so they always get
// the canonical English pages, plus hreflang links to the translations.

import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_INFO,
  isLocale,
  localizePath,
  negotiateLocale,
  splitLocale,
} from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const { locale, path } = splitLocale(pathname);

  if (locale && locale !== DEFAULT_LOCALE) return NextResponse.next();

  if (locale === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const preferred =
    cookie && isLocale(cookie) ? cookie : negotiateLocale(request.headers.get("accept-language"));

  if (preferred !== DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = localizePath(preferred, pathname);
    url.search = search;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${LOCALE_INFO[DEFAULT_LOCALE].segment}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.rewrite(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Skip Next internals, the health check, metadata files, and anything with
  // a file extension (images, CSS, robots.txt, sitemap.xml, manifest.json).
  matcher: ["/((?!_next/|health$|.*\\..*).*)"],
};
