import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig, whatsappLink } from "@/lib/config";
import { applyHref } from "@/lib/catalog";
import { applyServiceFor, schengenCountries, type SchengenCountry } from "@/lib/schengen/countries";
import { sharedCopy } from "@/lib/schengen/copy";
import { ButtonLink, cx } from "@/components/ui";

/** Link list of the Schengen country pages. Each link carries the keyword the page targets. */
export function SchengenGrid({ locale, exclude, dark }: { locale: Locale; exclude?: string; dark?: boolean }) {
  const label = (c: SchengenCountry) => (locale === "ar" ? `فيزا ${c.name.ar}` : locale === "fr" ? `Visa ${c.name.fr}` : `${c.name.en} visa`);
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {schengenCountries.filter((c) => c.slug !== exclude).map((c) => (
        <li key={c.slug}>
          <Link
            href={`/${locale}/schengen-visa/${c.slug}`}
            className={cx(
              "flex min-h-12 items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5",
              dark ? "border-white/10 bg-white/[0.04] text-white hover:border-gold-400/60" : "border-navy-100 bg-white text-navy-900 hover:border-gold-300 hover:shadow-md",
            )}
          >
            <span className="text-2xl leading-none" aria-hidden>{c.flag}</span>
            <span>{label(c)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * The call to action of the Schengen pages: the request form, Telegram for everyone, and WhatsApp for signed-in
 * visitors (signed-out visitors are invited to create an account first, as everywhere on the site).
 */
export function SchengenCta({ locale, signedIn, country, source }: { locale: Locale; signedIn: boolean; country?: SchengenCountry; source?: string | null }) {
  const t = sharedCopy[locale];
  const message = country
    ? { ar: `مرحبًا، أحتاج مساعدة في موعد فيزا ${country.name.ar}.`, fr: `Bonjour, j’ai besoin d’aide pour un rendez-vous visa ${country.name.fr}.`, en: `Hello, I need help with a ${country.name.en} visa appointment.` }[locale]
    : { ar: "مرحبًا، أحتاج مساعدة في موعد فيزا شنغن.", fr: "Bonjour, j’ai besoin d’aide pour un rendez-vous visa Schengen.", en: "Hello, I need help with a Schengen visa appointment." }[locale];
  const wa = signedIn ? whatsappLink(message) : null;
  const apply = applyHref(locale, { service: country ? applyServiceFor(country) : "appointment-assistance", destination: country?.iso2, source });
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

/** FAQ list rendered with native disclosure elements: readable without JavaScript and by search engines. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy-100 rounded-3xl border border-navy-100 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy-900">
            <h3 className="text-base">{f.q}</h3>
            <span className="mt-0.5 text-gold-500 transition group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-navy-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Serialises structured data for a script tag, escaping "<" so no value can close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
