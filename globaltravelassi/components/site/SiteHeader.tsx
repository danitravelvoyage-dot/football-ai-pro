import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { Logo } from "@/components/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { signOutAction } from "@/lib/actions/auth";
import { sharedCopy } from "@/lib/schengen/copy";
import { evisaShared } from "@/lib/evisa/copy";

export function SiteHeader({ locale, dict, signedIn }: { locale: Locale; dict: Dict; signedIn: boolean }) {
  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/schengen-visa`, label: sharedCopy[locale].nav },
    { href: `/${locale}/e-visa`, label: evisaShared[locale].nav },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-dashed border-gold-600/50 bg-paper-100/95 text-navy-800 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="shrink-0" aria-label={dict.brand.name}>
          <Logo tone="light" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-navy-700 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-stamp-500">
              {l.label}
            </Link>
          ))}
          {signedIn && (
            <Link href={`/${locale}/dashboard`} className="transition hover:text-stamp-500">
              {dict.nav.dashboard}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher current={locale} label={dict.nav.language} />
          </div>
          <details className="group lg:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl border-[1.5px] border-navy-800 text-navy-800 marker:hidden [&::-webkit-details-marker]:hidden" aria-label={dict.nav.menu}>
              <span className="block h-0.5 w-5 bg-current shadow-[0_-6px_0_currentColor,0_6px_0_currentColor]" aria-hidden />
            </summary>
            <div className="absolute inset-x-0 top-16 border-b border-dashed border-gold-600/50 bg-paper-50 px-4 pb-6 pt-4 shadow-xl">
              <div className="mb-4 flex justify-center"><LanguageSwitcher current={locale} label={dict.nav.language} /></div>
              <ul className="space-y-1 text-base">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="block rounded-xl px-3 py-3 hover:bg-paper-200">{l.label}</Link></li>
                ))}
                {signedIn ? (
                  <>
                    <li><Link href={`/${locale}/dashboard`} className="block rounded-xl px-3 py-3 hover:bg-paper-200">{dict.nav.dashboard}</Link></li>
                    <li>
                      <form action={signOutAction}>
                        <input type="hidden" name="locale" value={locale} />
                        <button className="block w-full rounded-xl px-3 py-3 text-start hover:bg-paper-200">{dict.nav.logout}</button>
                      </form>
                    </li>
                  </>
                ) : (
                  <li><Link href={`/${locale}/auth/login`} className="block rounded-xl px-3 py-3 hover:bg-paper-200">{dict.nav.login}</Link></li>
                )}
              </ul>
            </div>
          </details>
          <div className="hidden items-center gap-2 whitespace-nowrap lg:flex">
            {signedIn ? (
              <>
                <Link href={`/${locale}/dashboard`} className="rounded-full px-4 py-2 text-sm font-semibold text-navy-800 hover:text-stamp-500">{dict.nav.dashboard}</Link>
                <form action={signOutAction}>
                  <input type="hidden" name="locale" value={locale} />
                  <button className="rounded-xl border-[1.5px] border-navy-800 px-4 py-2 text-sm font-semibold hover:text-stamp-500">{dict.nav.logout}</button>
                </form>
              </>
            ) : (
              <Link href={`/${locale}/auth/login`} className="rounded-full px-4 py-2 text-sm font-semibold text-navy-800 hover:text-stamp-500">{dict.nav.login}</Link>
            )}
            <Link href={`/${locale}/apply`} className="rounded-xl bg-navy-800 px-5 py-2.5 text-sm font-semibold text-paper-100 transition hover:-translate-y-0.5 hover:bg-navy-700">
              {dict.nav.apply}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
