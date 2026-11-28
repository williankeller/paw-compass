"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "./I18nProvider";

/**
 * next/link that prefixes internal paths with the current locale. Write hrefs
 * as English paths ("/foods/chocolate"); on Portuguese pages this links to
 * "/pt-br/foods/chocolate".
 */
export default function LocaleLink({
  href,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const { href: localize } = useI18n();
  return <Link href={href.startsWith("/") ? localize(href) : href} {...props} />;
}
