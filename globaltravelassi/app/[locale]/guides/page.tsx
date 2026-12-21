import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates } from "@/lib/seo";
import { guides, guidesShared } from "@/lib/guides/content";
import { Container, Section } from "@/components/ui";
import { jsonLd, SchengenCta } from "@/components/site/Schengen";
import { GuideCards } from "@/components/site/Guides";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = guidesShared[raw];
  return {
    title: { absolute: t.hubMetaTitle },
    description: t.hubMetaDescription,
    alternates: seoAlternates(raw, "/guides"),
    openGraph: { title: t.hubMetaTitle, description: t.hubMetaDescription, url: `${siteConfig.siteUrl}/${raw}/guides`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(raw), type: "website" },
  };
}

export default async function GuidesHubPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ utm_source?: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = guidesShared[locale];
  const { utm_source: source } = await searchParams;
  const signedIn = Boolean(await getCurrentUser());
  const base = `${siteConfig.siteUrl}/${locale}`;
  const structured = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.hubTitle,
    itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.copy[locale].h1, url: `${base}/guides/${g.slug}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <Section className="pt-12 sm:pt-16">
        <Container className="max-w-5xl">
          <nav aria-label="breadcrumb" className="text-sm text-navy-600">
            <Link href={`/${locale}`} className="hover:text-stamp-500">{siteConfig.name}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span>{t.nav}</span>
          </nav>
          <header className="mt-6 max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">{t.eyebrow}</p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.hubTitle}</h1>
            <p className="text-lg leading-relaxed text-navy-700">{t.hubIntro}</p>
          </header>
          <div className="mt-10"><GuideCards locale={locale} /></div>
          <div className="mt-14"><SchengenCta locale={locale} signedIn={signedIn} source={source} /></div>
        </Container>
      </Section>
    </>
  );
}
