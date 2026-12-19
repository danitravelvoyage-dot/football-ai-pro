import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates } from "@/lib/seo";
import { evisaCopy, evisaShared } from "@/lib/evisa/copy";
import { findEvisaCountry, portalHost } from "@/lib/evisa/countries";
import { Card, Container, Section, SectionHeading } from "@/components/ui";
import { FaqList, jsonLd } from "@/components/site/Schengen";
import { EvisaCta, EvisaGrid } from "@/components/site/Evisa";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; country: string }> }): Promise<Metadata> {
  const { locale: raw, country: slug } = await params;
  const country = findEvisaCountry(slug);
  // notFound here, before any streaming starts, so an unknown country answers with a real 404 status.
  if (!isLocale(raw) || !country) notFound();
  const t = evisaCopy(country, raw);
  const path = `/e-visa/${country.slug}`;
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: seoAlternates(raw, path),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `${siteConfig.siteUrl}/${raw}${path}`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(raw), type: "article" },
  };
}

export default async function EvisaCountryPage({ params, searchParams }: { params: Promise<{ locale: string; country: string }>; searchParams: Promise<{ utm_source?: string }> }) {
  const { locale: raw, country: slug } = await params;
  const country = findEvisaCountry(slug);
  if (!isLocale(raw) || !country) notFound();
  const locale = raw as Locale;
  const t = evisaCopy(country, locale);
  const shared = evisaShared[locale];
  const { utm_source: source } = await searchParams;
  const signedIn = Boolean(await getCurrentUser());
  const base = `${siteConfig.siteUrl}/${locale}`;
  const url = `${base}/e-visa/${country.slug}`;
  const nf = new Intl.NumberFormat(locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-GB", { useGrouping: false });

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.h1,
      serviceType: `${country.name.en} e-visa application assistance`,
      description: t.metaDescription,
      url,
      areaServed: { "@type": "Country", name: "Algeria" },
      provider: { "@type": "TravelAgency", name: siteConfig.name, url: base },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: base },
        { "@type": "ListItem", position: 2, name: shared.nav, item: `${base}/e-visa` },
        { "@type": "ListItem", position: 3, name: country.name[locale], item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <Section className="pt-12 sm:pt-16">
        <Container className="max-w-4xl">
          <nav aria-label="breadcrumb" className="text-sm text-navy-600">
            <Link href={`/${locale}`} className="hover:text-gold-600">{siteConfig.name}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <Link href={`/${locale}/e-visa`} className="hover:text-gold-600">{shared.nav}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span>{country.name[locale]}</span>
          </nav>

          <header className="mt-6 space-y-5">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">
              <span className="text-4xl leading-none" role="img" aria-label={country.name[locale]}>{country.flag}</span>
              {shared.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.h1}</h1>
            <p className="text-lg leading-relaxed text-navy-700">{t.intro}</p>
          </header>

          <Card className="mt-10">
            <h2 className="font-display text-2xl text-navy-900">{t.facts.title}</h2>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-navy-500">{t.facts.kind}</dt><dd className="font-semibold text-navy-900">{t.facts.kindValue}</dd></div>
              <div>
                <dt className="text-navy-500">{t.facts.portal}</dt>
                <dd className="font-semibold text-navy-900">
                  <a href={country.portal} target="_blank" rel="noopener noreferrer" className="underline decoration-gold-400 underline-offset-4 hover:text-gold-600" dir="ltr">{portalHost(country)}</a>
                </dd>
              </div>
              <div><dt className="text-navy-500">{t.facts.where}</dt><dd className="font-semibold text-navy-900">{t.facts.whereValue}</dd></div>
              <div><dt className="text-navy-500">{t.facts.checked}</dt><dd className="font-semibold text-navy-900">{t.facts.checkedValue}</dd></div>
            </dl>
          </Card>

          <div className="mt-12">
            <SectionHeading title={t.conditionsTitle} />
            <p className="mt-6 leading-relaxed text-navy-700">{t.conditions}</p>
          </div>

          <div className="mt-12">
            <SectionHeading title={t.helpTitle} />
            <ul className="mt-6 list-disc space-y-3 ps-5 leading-relaxed text-navy-700">{t.help.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>

          <div className="mt-12">
            <SectionHeading title={t.processTitle} />
            <ol className="mt-6 space-y-4">
              {t.process.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-sm font-bold text-navy-950">{nf.format(i + 1)}</span>
                  <span className="pt-1 leading-relaxed text-navy-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12">
            <SectionHeading title={t.docsTitle} />
            <ul className="mt-6 list-disc space-y-3 ps-5 leading-relaxed text-navy-700">{t.docs.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="mt-5 rounded-2xl bg-gold-50 p-4 text-sm leading-relaxed text-navy-800">{t.docsNote}</p>
          </div>

          <div className="mt-12 rounded-3xl border border-gold-300 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-navy-900">{t.warningTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-700">{t.warning}</p>
          </div>

          <div className="mt-12"><EvisaCta locale={locale} signedIn={signedIn} country={country} source={source} /></div>

          <div className="mt-12">
            <SectionHeading title={t.faqTitle} />
            <div className="mt-6"><FaqList items={t.faq} /></div>
          </div>

          <div className="mt-14">
            <SectionHeading title={shared.othersTitle} />
            <div className="mt-6"><EvisaGrid locale={locale} exclude={country.slug} /></div>
            <p className="mt-6"><Link href={`/${locale}/e-visa`} className="font-semibold text-navy-800 hover:text-gold-600">{shared.all} →</Link></p>
          </div>
        </Container>
      </Section>
    </>
  );
}
