import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { telegramCopy } from "@/lib/contact/telegram";
import { getDictionary, type Locale } from "@/lib/i18n";

/**
 * Phones only: the two actions that matter, always in reach at the bottom of the screen. Telegram is shown to every
 * visitor; WhatsApp stays for signed-in visitors (its own button sits above this bar).
 */
export function MobileActionBar({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <nav
      aria-label={dict.nav.apply}
      className="mobile-actionbar fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-paper-300 bg-paper-100/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur md:hidden"
    >
      <Link href={`/${locale}/apply`} className="flex min-h-12 flex-1 items-center justify-center rounded-2xl bg-stamp-500 px-4 text-base font-semibold text-white">
        {dict.nav.apply}
      </Link>
      {siteConfig.telegramUrl && (
        <a href={siteConfig.telegramUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#229ED9] px-4 text-base font-semibold text-white">
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="currentColor"><path d="M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.78.84l-4.93-3.63-2.38 2.29c-.26.26-.48.48-.99.48l.35-5.02 9.13-8.25c.4-.35-.09-.55-.61-.2L6.2 13.2l-4.86-1.52c-1.06-.33-1.08-1.06.22-1.57l19-7.32c.88-.33 1.65.2 1.38 1.51z" /></svg>
          {telegramCopy[locale].button}
        </a>
      )}
    </nav>
  );
}
