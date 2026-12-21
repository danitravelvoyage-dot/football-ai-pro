"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n/config";

/** Links to the same page in another language and remembers the choice in a cookie. */
export function LanguageSwitcher({ current, label, compact = false }: { current: Locale; label: string; compact?: boolean }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.replace(/^\/(ar|fr|en)(?=\/|$)/, "");
  const remember = (locale: Locale) => {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
  };
  const code = (locale: Locale) => (locale === "ar" ? "AR" : locale === "fr" ? "FR" : "EN");

  // Desktop header: one small button that opens the list, so the header stays light.
  if (compact) {
    return (
      <details className="relative">
        <summary
          aria-label={label}
          className="flex cursor-pointer list-none items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-semibold text-navy-800 hover:text-stamp-500 marker:hidden [&::-webkit-details-marker]:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
          </svg>
          {code(current)}
          <svg viewBox="0 0 20 20" className="size-3.5" fill="currentColor" aria-hidden><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" /></svg>
        </summary>
        <ul className="absolute end-0 top-full z-50 mt-2 min-w-36 rounded-xl border border-navy-800 bg-paper-50 p-1 text-sm shadow-xl">
          {locales.map((locale) => (
            <li key={locale}>
              <Link
                href={`/${locale}${rest}`}
                hrefLang={locale}
                aria-current={locale === current ? "page" : undefined}
                onClick={(e) => {
                  remember(locale);
                  const menu = e.currentTarget.closest("details");
                  if (menu) menu.open = false;
                }}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 ${locale === current ? "bg-navy-800 text-paper-100" : "text-navy-800 hover:bg-paper-200"}`}
              >
                <span>{localeNames[locale]}</span>
                <span className="text-xs opacity-70">{code(locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  return (
    <nav aria-label={label} className="flex items-center gap-1 rounded-full border border-navy-800/25 p-1 text-xs font-semibold">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            aria-current={active ? "page" : undefined}
            onClick={() => remember(locale)}
            className={`rounded-full px-3 py-1.5 transition ${active ? "bg-navy-800 text-paper-100" : "text-navy-700 hover:text-navy-900"}`}
          >
            {code(locale)}
            <span className="sr-only">{localeNames[locale]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
