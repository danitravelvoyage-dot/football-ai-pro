import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig, whatsappLink } from "@/lib/config";
import { applyHref } from "@/lib/catalog";
import { evisaCountries, type EvisaCountry } from "@/lib/evisa/countries";
import { evisaShared } from "@/lib/evisa/copy";
import { ButtonLink } from "@/components/ui";

/** Link list of the e-visa destination pages. Each link carries the keyword the page targets. */
export function EvisaGrid({ locale, exclude }: { locale: Locale; exclude?: string }) {
  const t = evisaShared[locale];
  const label = (c: EvisaCountry) => {
    const short = c.kind === "eta" ? "ETA" : locale === "ar" ? "تأشيرة إلكترونية" : "e-visa";
    return locale === "ar" ? `${short} ${c.name.ar}` : locale === "fr" ? `${short === "e-visa" ? "E-visa" : short} ${c.name.fr}` : `${c.name.en} ${short}`;
  };
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {evisaCountries.filter((c) => c.slug !== exclude).map((c) => (
        <li key={c.slug}>
          <Link
            href={`/${locale}/e-visa/${c.slug}`}
            className="flex min-h-12 items-center gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
          >
            <span className="text-2xl leading-none" aria-hidden>{c.flag}</span>
            <span>{label(c)}</span>
            {c.conditional && <span className="ms-auto rounded-full bg-gold-50 px-2 py-0.5 text-xs font-medium text-navy-700">{t.conditionalBadge}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Call to action of the e-visa pages: request form, Telegram for everyone, WhatsApp only for signed-in visitors. */
export function EvisaCta({ locale, signedIn, country, source }: { locale: Locale; signedIn: boolean; country?: EvisaCountry; source?: string | null }) {
  const t = evisaShared[locale];
  const message = country
    ? { ar: `مرحبًا، أحتاج مساعدة في التأشيرة الإلكترونية ل${country.name.ar}.`, fr: `Bonjour, j’ai besoin d’aide pour un e-visa ${country.name.fr}.`, en: `Hello, I need help with a ${country.name.en} e-visa.` }[locale]
    : { ar: "مرحبًا، أحتاج مساعدة في تأشيرة إلكترونية.", fr: "Bonjour, j’ai besoin d’aide pour un e-visa.", en: "Hello, I need help with an e-visa." }[locale];
  const wa = signedIn ? whatsappLink(message) : null;
  const apply = applyHref(locale, { service: "e-visa", destination: country?.iso2, source });
  return (
    <div className="rounded-3xl bg-navy-950 p-7 text-white shadow-xl sm:p-10">
      <h2 className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{t.ctaTitle}</h2>
      <p className="mt-4 max-w-2xl text-navy-100">{t.ctaText}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink href={apply} variant="gold">{t.ctaApply}</ButtonLink>
        {wa ? (
          <ButtonLink href={wa} external variant="whatsapp">{t.ctaWhatsapp}</ButtonLink>
        ) : siteConfig.whatsappNumber ? (
          <ButtonLink href={`/${locale}/auth/register`} variant="whatsapp">{t.ctaWhatsappSignedOut}</ButtonLink>
        ) : null}
        {siteConfig.telegramUrl && (
          <a href={siteConfig.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#229ED9] px-6 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1b8cc2]">
            {t.ctaTelegram}
          </a>
        )}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-navy-300">{t.disclaimer}</p>
    </div>
  );
}
