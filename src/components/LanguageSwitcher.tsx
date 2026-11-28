"use client";

import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_COOKIE, LOCALE_INFO, localizePath, splitLocale } from "@/lib/i18n";
import Flag from "./Flag";
import { useI18n } from "./I18nProvider";

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Footer language picker: a drop-up (Bootstrap dropdown) so it scales to any
 * number of languages. Each option is a real link to the same page in that
 * language, so crawlers can follow them. Picking one also stores the choice
 * in a cookie, which src/proxy.ts honors over the browser language.
 */
export default function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const { path } = splitLocale(usePathname() || "/");
  const current = LOCALE_INFO[locale];

  return (
    <div className="dropup language-switcher">
      <button
        type="button"
        className="btn btn-sm language-switcher__toggle dropdown-toggle"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        aria-label={`${t.switcher.label}: ${current.label}`}
      >
        <Flag code={current.flag} />
        <span>{current.label}</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end language-switcher__menu">
        {LOCALES.map((l) => {
          const info = LOCALE_INFO[l];
          const active = l === locale;
          return (
            <li key={l}>
              <a
                href={localizePath(l, path)}
                hrefLang={l}
                lang={l}
                aria-current={active ? "true" : undefined}
                className={`dropdown-item d-flex align-items-center gap-2${active ? " active" : ""}`}
                onClick={() => {
                  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
                }}
              >
                <Flag code={info.flag} />
                <span>{info.label}</span>
                {active && <i className="bi bi-check2 ms-auto" aria-hidden="true"></i>}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
