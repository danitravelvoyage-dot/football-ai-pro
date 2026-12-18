import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth";
import { tiktokCopy } from "@/lib/tiktok/copy";
import { Container, Section } from "@/components/ui";
import { SchengenCta } from "@/components/site/Schengen";

export const dynamic = "force-dynamic";

/**
 * Landing page for the TikTok bio link. Kept out of search results and the sitemap: it repeats the carousel for
 * visitors coming from TikTok, and requests started here are attributed to TikTok (utm_source=tiktok).
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = tiktokCopy[raw];
  return { title: { absolute: t.metaTitle }, description: t.metaDescription, robots: { index: false, follow: true } };
}

export default async function TiktokLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = tiktokCopy[locale];
  const signedIn = Boolean(await getCurrentUser());

  return (
    <Section className="pt-12 sm:pt-16">
      <Container className="max-w-3xl">
        <header className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">{t.eyebrow}</p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.h1}</h1>
          <p className="text-lg leading-relaxed text-navy-700">{t.intro}</p>
        </header>

        <div className="mt-10"><SchengenCta locale={locale} signedIn={signedIn} source="tiktok" /></div>

        <section className="mt-14" aria-labelledby="checklist">
          <h2 id="checklist" className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">{t.checklistTitle}</h2>
          <ol className="mt-6 divide-y divide-dashed divide-navy-200 rounded-3xl border border-navy-100 bg-white">
            {t.checklist.map((item, i) => (
              <li key={item.title} className="flex gap-5 p-5 sm:p-6">
                <span className="font-mono text-sm font-semibold text-gold-600" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-700">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 border-s-4 border-gold-400 ps-4 text-sm leading-relaxed text-navy-700">{t.checklistNote}</p>
        </section>

        <section className="mt-14" aria-labelledby="rules">
          <h2 id="rules" className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">{t.rulesTitle}</h2>
          <ul className="mt-6 space-y-3">
            {t.rules.map((rule) => (
              <li key={rule} className="rounded-2xl border border-navy-100 bg-white p-4 text-sm leading-relaxed text-navy-700">{rule}</li>
            ))}
          </ul>
        </section>

        <section className="mt-14" aria-labelledby="more">
          <h2 id="more" className="font-display text-2xl font-semibold text-navy-900">{t.moreTitle}</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/schengen-visa?utm_source=tiktok`} className="font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4 hover:text-gold-600">{t.moreSchengen} →</Link>
            <Link href={`/${locale}/services?utm_source=tiktok`} className="font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4 hover:text-gold-600">{t.moreServices} →</Link>
          </div>
        </section>
      </Container>
    </Section>
  );
}
