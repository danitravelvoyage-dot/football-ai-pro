import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates } from "@/lib/seo";
import { evisaShared } from "@/lib/evisa/copy";
import { evisaCountries } from "@/lib/evisa/countries";
import { Container, Section, SectionHeading } from "@/components/ui";
import { jsonLd } from "@/components/site/Schengen";
import { EvisaCta, EvisaGrid } from "@/components/site/Evisa";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = evisaShared[raw];
  return {
    title: { absolute: t.hubMetaTitle },
    description: t.hubMetaDescription,
    alternates: seoAlternates(raw, "/e-visa"),
    openGraph: { title: t.hubMetaTitle, description: t.hubMetaDescription, url: `${siteConfig.siteUrl}/${raw}/e-visa`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(raw), type: "website" },
  };
}

export default async function EvisaHubPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ utm_source?: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = evisaShared[locale];
  const { utm_source: source } = await searchParams;
  const signedIn = Boolean(await getCurrentUser());
  const base = `${siteConfig.siteUrl}/${locale}`;

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.hubH1,
      serviceType: "E-visa application assistance",
      description: t.hubMetaDescription,
      url: `${base}/e-visa`,
      areaServed: { "@type": "Country", name: "Algeria" },
      provider: { "@type": "TravelAgency", name: siteConfig.name, url: base },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.hubListTitle,
        itemListElement: evisaCountries.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.name[locale], url: `${base}/e-visa/${c.slug}` } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: base },
        { "@type": "ListItem", position: 2, name: t.nav, item: `${base}/e-visa` },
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
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-500">{t.eyebrow}</p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.hubH1}</h1>
            <p className="text-lg leading-relaxed text-navy-700">{t.hubIntro}</p>
          </header>

          <div className="mt-12">
            <SectionHeading title={t.hubListTitle} />
            <div className="mt-6"><EvisaGrid locale={locale} /></div>
            <p className="mt-5 rounded-2xl bg-gold-50 p-4 text-sm leading-relaxed text-navy-800">{t.hubNote}</p>
          </div>

          <div className="mt-12"><EvisaCta locale={locale} signedIn={signedIn} source={source} /></div>

          <p className="mt-10 flex flex-wrap gap-6 text-sm font-semibold">
            <Link href={`/${locale}/services/e-visa`} className="text-navy-800 hover:text-gold-600">{t.serviceLink} →</Link>
            <Link href={`/${locale}/schengen-visa`} className="text-navy-800 hover:text-gold-600">{t.schengenLink} →</Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
