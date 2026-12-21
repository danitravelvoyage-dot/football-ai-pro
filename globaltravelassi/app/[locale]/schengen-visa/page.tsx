import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates } from "@/lib/seo";
import { sharedCopy } from "@/lib/schengen/copy";
import { schengenCountries } from "@/lib/schengen/countries";
import { Container, Section, SectionHeading } from "@/components/ui";
import { FaqList, SchengenCta, SchengenGrid, jsonLd } from "@/components/site/Schengen";
import { GuideCards } from "@/components/site/Guides";
import { guidesShared } from "@/lib/guides/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = sharedCopy[raw];
  return {
    title: { absolute: t.hubMetaTitle },
    description: t.hubMetaDescription,
    alternates: seoAlternates(raw, "/schengen-visa"),
    openGraph: { title: t.hubMetaTitle, description: t.hubMetaDescription, url: `${siteConfig.siteUrl}/${raw}/schengen-visa`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(raw), type: "website" },
  };
}

export default async function SchengenHubPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ utm_source?: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = sharedCopy[locale];
  const { utm_source: source } = await searchParams;
  const signedIn = Boolean(await getCurrentUser());
  const base = `${siteConfig.siteUrl}/${locale}`;

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.hubH1,
      serviceType: "Schengen visa appointment assistance",
      description: t.hubMetaDescription,
      url: `${base}/schengen-visa`,
      areaServed: { "@type": "Country", name: "Algeria" },
      provider: { "@type": "TravelAgency", name: siteConfig.name, url: base },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.gridTitle,
        itemListElement: schengenCountries.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${c.name[locale]}`, url: `${base}/schengen-visa/${c.slug}` } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.hubFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: base },
        { "@type": "ListItem", position: 2, name: t.nav, item: `${base}/schengen-visa` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <Section className="pt-12 sm:pt-16">
        <Container className="max-w-5xl">
          <nav aria-label="breadcrumb" className="text-sm text-navy-600">
            <Link href={`/${locale}`} className="hover:text-gold-600">{siteConfig.name}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span>{t.nav}</span>
          </nav>
          <header className="mt-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">{t.homeEyebrow}</p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.hubH1}</h1>
            <p className="text-lg leading-relaxed text-navy-700">{t.hubIntro}</p>
          </header>

          <div className="mt-12">
            <SectionHeading title={t.gridTitle} subtitle={t.gridSubtitle} />
            <div className="mt-8"><SchengenGrid locale={locale} /></div>
          </div>

          <div className="mt-14">
            <SectionHeading title={t.hubWhyTitle} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.hubWhy.map((w) => (
                <li key={w} className="rounded-2xl border border-navy-100 bg-white p-5 text-sm leading-relaxed text-navy-700">{w}</li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <SectionHeading title={t.faqTitle} />
            <div className="mt-6"><FaqList items={t.hubFaq} /></div>
          </div>

          <div className="mt-14">
            <SectionHeading title={guidesShared[locale].hubTitle} />
            <div className="mt-6"><GuideCards locale={locale} /></div>
          </div>
          <div className="mt-14"><SchengenCta locale={locale} signedIn={signedIn} source={source} /></div>
        </Container>
      </Section>
    </>
  );
}
