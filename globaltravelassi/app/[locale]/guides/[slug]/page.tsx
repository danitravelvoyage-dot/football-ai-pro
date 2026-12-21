import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates } from "@/lib/seo";
import { findGuide, guidesShared } from "@/lib/guides/content";
import { Container, Section, SectionHeading } from "@/components/ui";
import { FaqList, jsonLd, SchengenCta } from "@/components/site/Schengen";
import { GuideCards } from "@/components/site/Guides";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const guide = findGuide(slug);
  // notFound here, before any streaming starts, so an unknown guide answers with a real 404 status.
  if (!isLocale(raw) || !guide) notFound();
  const t = guide.copy[raw];
  const path = `/guides/${guide.slug}`;
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: seoAlternates(raw, path),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `${siteConfig.siteUrl}/${raw}${path}`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(raw), type: "article" },
  };
}

export default async function GuidePage({ params, searchParams }: { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ utm_source?: string }> }) {
  const { locale: raw, slug } = await params;
  const guide = findGuide(slug);
  if (!isLocale(raw) || !guide) notFound();
  const locale = raw as Locale;
  const t = guide.copy[locale];
  const shared = guidesShared[locale];
  const { utm_source: source } = await searchParams;
  const signedIn = Boolean(await getCurrentUser());
  const base = `${siteConfig.siteUrl}/${locale}`;
  const url = `${base}/guides/${guide.slug}`;
  const updated = new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long" }).format(new Date(guide.updated));

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.h1,
      description: t.metaDescription,
      inLanguage: locale,
      dateModified: guide.updated,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: siteConfig.name, url: base },
      publisher: { "@type": "Organization", name: siteConfig.name, url: base },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: base },
        { "@type": "ListItem", position: 2, name: shared.nav, item: `${base}/guides` },
        { "@type": "ListItem", position: 3, name: t.h1, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <Section className="pt-12 sm:pt-16">
        <Container className="max-w-3xl">
          <nav aria-label="breadcrumb" className="text-sm text-navy-600">
            <Link href={`/${locale}`} className="hover:text-stamp-500">{siteConfig.name}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <Link href={`/${locale}/guides`} className="hover:text-stamp-500">{shared.nav}</Link>
          </nav>

          <header className="mt-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">{shared.eyebrow}</p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">{t.h1}</h1>
            <p className="text-sm text-navy-500">{shared.updated} <time dateTime={guide.updated}>{updated}</time></p>
            <p className="text-lg leading-relaxed text-navy-700">{t.intro}</p>
          </header>

          {t.sections.map((s) => (
            <section key={s.title} className="mt-12">
              <SectionHeading title={s.title} />
              {s.text && <p className="mt-6 leading-relaxed text-navy-700">{s.text}</p>}
              {s.items && <ul className="mt-6 list-disc space-y-3 ps-5 leading-relaxed text-navy-700">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>}
            </section>
          ))}

          <p className="mt-10 rounded-2xl border border-dashed border-gold-600/60 bg-paper-50 p-4 text-sm leading-relaxed text-navy-800">{shared.note}</p>

          <div className="mt-12"><SchengenCta locale={locale} signedIn={signedIn} source={source} /></div>

          <div className="mt-12">
            <SectionHeading title={{ ar: "أسئلة شائعة", fr: "Questions fréquentes", en: "Frequently asked questions" }[locale]} />
            <div className="mt-6"><FaqList items={t.faq} /></div>
          </div>
        </Container>
        <Container className="mt-14 max-w-5xl">
          <SectionHeading title={shared.others} />
          <div className="mt-6"><GuideCards locale={locale} exclude={guide.slug} /></div>
          <p className="mt-6"><Link href={`/${locale}/guides`} className="font-semibold text-navy-800 hover:text-stamp-500">{shared.all} →</Link></p>
        </Container>
      </Section>
    </>
  );
}
