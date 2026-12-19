import { siteConfig } from "@/lib/config";
import { telegramCopy } from "@/lib/contact/telegram";
import type { Locale } from "@/lib/i18n";

/** Telegram button, shown to every visitor. Sits above the WhatsApp button when that one is shown too. */
export function TelegramFloat({ locale, raised }: { locale: Locale; raised: boolean }) {
  if (!siteConfig.telegramUrl) return null;
  const label = telegramCopy[locale].button;
  return (
    <a
      href={siteConfig.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`telegram-float fixed end-5 z-40 hidden md:inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#1b8cc2] ${raised ? "bottom-20" : "bottom-5"}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden fill="currentColor"><path d="M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.78.84l-4.93-3.63-2.38 2.29c-.26.26-.48.48-.99.48l.35-5.02 9.13-8.25c.4-.35-.09-.55-.61-.2L6.2 13.2l-4.86-1.52c-1.06-.33-1.08-1.06.22-1.57l19-7.32c.88-.33 1.65.2 1.38 1.51z" /></svg>
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
