import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { guides, guidesShared } from "@/lib/guides/content";

/** Cards linking to the practical guides (hub, other guides, Schengen pages). */
export function GuideCards({ locale, exclude }: { locale: Locale; exclude?: string }) {
  const t = guidesShared[locale];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {guides.filter((g) => g.slug !== exclude).map((g) => (
        <li key={g.slug}>
          <Link href={`/${locale}/guides/${g.slug}`} className="passport-card flex h-full flex-col rounded-2xl bg-paper-50 p-6 transition hover:-translate-y-0.5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{t.eyebrow}</span>
            <span className="mt-3 font-display text-xl font-semibold leading-snug text-navy-900">{g.copy[locale].h1}</span>
            <span className="mt-3 flex-1 text-sm leading-relaxed text-navy-700">{g.copy[locale].card}</span>
            <span className="mt-5 text-sm font-semibold text-stamp-500">{t.read} →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
