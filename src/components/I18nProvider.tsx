"use client";

import { createContext, useContext } from "react";
import { localizePath, type Locale } from "@/lib/i18n";
import type { ClientMessages } from "@/lib/messages";

const I18nContext = createContext<{ locale: Locale; t: ClientMessages } | null>(null);

/** Makes the current locale and its client messages available to client components. */
export default function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: ClientMessages;
  children: React.ReactNode;
}) {
  return <I18nContext.Provider value={{ locale, t: messages }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return { ...ctx, href: (path: string) => localizePath(ctx.locale, path) };
}
