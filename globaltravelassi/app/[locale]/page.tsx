import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getActiveServices } from "@/lib/queries";
import { applyHref } from "@/lib/catalog";
import { whatsappLink, siteConfig } from "@/lib/config";
import { getCurrentUser } from "@/lib/auth";
import { ogLocale, seoAlternates, seoCopy } from "@/lib/seo";
import { sharedCopy } from "@/lib/schengen/copy";
import { schengenCountries } from "@/lib/schengen/countries";
import { SchengenGrid } from "@/components/site/Schengen";
import { EvisaGrid } from "@/components/site/Evisa";
import { evisaShared } from "@/lib/evisa/copy";

/** The words of the stamp on the hero passport page. */
const stampCopy: Record<Locale, [string, string]> = { ar: ["ملف", "مرتّب"], fr: ["Dossier", "prêt"], en: ["File", "ready"] };

/** Quick links under the hero: the destinations people ask about most. */
const quickLinks = [
  { code: "FR", href: "/schengen-visa/france" },
  { code: "ES", href: "/schengen-visa/spain" },
  { code: "TR", href: "/e-visa/turkey" },
  { code: "IT", href: "/schengen-visa/italy" },
  { code: "QA", href: "/e-visa/qatar" },
  { code: "DE", href: "/schengen-visa/germany" },
];

const schengenSlugByIso: Record<string, string> = Object.fromEntries(schengenCountries.map((c) => [c.iso2, c.slug]));
import { Container, Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CinematicBackdrop } from "@/components/site/CinematicBackdrop";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Reveal } from "@/components/Reveal";
import { popularDestinations, flagEmoji } from "@/lib/destinations";
import { countryName } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "ar";
  const seo = seoCopy[locale];
  return {
    title: { absolute: seo.homeTitle },
    description: seo.homeDescription,
    alternates: seoAlternates(locale, ""),
    openGraph: { title: seo.homeTitle, description: seo.homeDescription, url: `${siteConfig.siteUrl}/${locale}`, siteName: "GLOBALTRAVELASSI", locale: ogLocale(locale), type: "website" },
  };
}


export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ utm_source?: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const { utm_source: source } = await searchParams;
  const dict = getDictionary(locale);
  const services = await getActiveServices();
  // WhatsApp is offered only to signed-in visitors.
  const wa = (await getCurrentUser()) ? whatsappLink(dict.home.whatsappCta) : null;
  const start = applyHref(locale, { source });
  const schengen = sharedCopy[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/${locale}`,
    description: seoCopy[locale].homeDescription,
    areaServed: [{ "@type": "Country", name: "Algeria" }, { "@type": "Country", name: "Morocco" }, { "@type": "Country", name: "Tunisia" }],
    address: { "@type": "PostalAddress", addressCountry: "DZ" },
    knowsAbout: ["France visa appointment", "Schengen visa", "Visa application file", "E-visa", "Hotel booking for visa", "Flight booking"],
    ...(siteConfig.telegramUrl ? { sameAs: [siteConfig.telegramUrl] } : {}),
    inLanguage: locale,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: a passport page with the headline, two actions and quick destination links */}
      <section className="pb-6 pt-6 sm:pb-10 sm:pt-12">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="passport-card relative overflow-hidden rounded-[1.75rem] bg-paper-50 p-6 sm:p-10">
            <div className="absolute end-5 top-5 grid size-24 -rotate-12 place-items-center rounded-full border-[2.5px] border-stamp-500 text-center text-xs font-bold leading-tight text-stamp-500 opacity-85 sm:end-8 sm:top-8 sm:size-28" aria-hidden>
              <span>{stampCopy[locale][0]}<span className="block text-lg">{stampCopy[locale][1]}</span>✓</span>
            </div>
            <p className="pe-28 text-xs font-semibold tracking-wide text-gold-600 sm:pe-32">{dict.home.eyebrow}</p>
            <h1 className="mt-3 max-w-xl pe-24 font-display text-[1.9rem] font-bold leading-tight text-navy-900 sm:pe-28 sm:text-5xl">{dict.home.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-600 sm:text-lg">{dict.home.subtitle}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={start} variant="ink" className="sm:min-w-56">
                {dict.home.primaryCta} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
              </ButtonLink>
              <ButtonLink href={`/${locale}/services`} variant="line">{dict.nav.services}</ButtonLink>
              {wa && (
                <ButtonLink href={wa} variant="whatsapp" external>
                  <MessageCircle className="size-5" aria-hidden /> {dict.home.whatsappCta}
                </ButtonLink>
              )}
            </div>
            <p className="mt-7 overflow-hidden whitespace-nowrap font-mono text-[10px] tracking-[0.25em] text-gold-600/80" dir="ltr" aria-hidden>
              P&lt;DZAGLOBALTRAVELASSI&lt;&lt;VISA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
            </p>
          </div>
          <aside aria-label={dict.home.stepsTitle} className="hidden rounded-[1.75rem] border-[1.5px] border-navy-800 bg-paper-50 p-8 lg:block">
            <p className="text-xs font-semibold tracking-wide text-gold-600">{dict.home.stepsTitle}</p>
            <ol className="mt-6 space-y-6">
              {dict.home.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy-800 font-display font-semibold text-navy-800">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-navy-900">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-navy-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </Container>
        <Container className="mt-6">
          <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {quickLinks.map((q) => (
              <li key={q.href} className="shrink-0">
                <Link href={`/${locale}${q.href}`} className="inline-flex items-center gap-2 rounded-full border border-paper-300 bg-paper-50 px-4 py-2 text-sm font-medium text-navy-800 hover:border-navy-800">
                  <span aria-hidden>{flagEmoji(q.code)}</span>{countryName(q.code, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Credibility strip */}
      <section aria-label={dict.home.trustTitle} className="border-b border-mist-200 bg-white">
        <Container className="grid gap-px py-2 md:grid-cols-3">
          {dict.home.credibility.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="flex h-full items-start gap-4 px-2 py-6 md:px-6">
                <span className="mt-1 inline-block h-8 w-px shrink-0 bg-champagne-400" aria-hidden />
                <div>
                  <p className="font-display text-lg font-semibold text-navy-900">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-600">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Services */}
      <Section id="services">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={dict.nav.services} title={dict.home.servicesTitle} subtitle={dict.home.servicesSubtitle} />
          </Reveal>
          {services.length === 0 ? (
            <p className="mt-10 rounded-3xl border border-navy-100 bg-navy-50/60 p-8 text-navy-700">{dict.services.noServices}</p>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.id} delay={(i % 3) * 90}>
                  <ServiceCard service={service} dict={dict} locale={locale} source={source} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* Schengen visa appointments: one page per country */}
      <Section className="bg-paper-200/60" id="schengen">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={schengen.homeEyebrow} title={schengen.homeTitle} subtitle={schengen.homeText} />
          </Reveal>
          <div className="mt-10"><SchengenGrid locale={locale} /></div>
          <div className="mt-8">
            <ButtonLink href={`/${locale}/schengen-visa`} variant="navy">{schengen.homeAll} →</ButtonLink>
          </div>
        </Container>
      </Section>

      {/* E-visas: one page per destination */}
      <Section id="e-visa">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={evisaShared[locale].eyebrow} title={evisaShared[locale].hubH1} subtitle={evisaShared[locale].hubNote} />
          </Reveal>
          <div className="mt-10"><EvisaGrid locale={locale} /></div>
          <div className="mt-8">
            <ButtonLink href={`/${locale}/e-visa`} variant="navy">{evisaShared[locale].all} →</ButtonLink>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section dark className="overflow-hidden">
        <Container>
          <Reveal>
            <SectionHeading dark eyebrow={dict.nav.apply} title={dict.home.stepsTitle} />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {dict.home.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <li className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                  <span className="flex size-12 items-center justify-center rounded-full border border-gold-400/60 font-display text-lg text-gold-300">{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-200">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Why choose us */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading eyebrow={dict.home.trustTitle} title={dict.home.whyTitle} subtitle={dict.home.whySubtitle} />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.why.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-mist-200 bg-paper-200/60 p-7 transition duration-500 hover:-translate-y-1 hover:border-champagne-300 hover:bg-white hover:shadow-xl hover:shadow-navy-900/5">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-navy-900 font-display text-champagne-300">{i + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Popular destinations */}
      <Section className="bg-paper-200/60">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={dict.services.title} title={dict.home.destinationsTitle} subtitle={dict.home.destinationsText} />
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {popularDestinations.map((code, i) => (
              <Reveal key={code} delay={i * 60}>
                <li>
                  <Link
                    href={schengenSlugByIso[code] ? `/${locale}/schengen-visa/${schengenSlugByIso[code]}` : applyHref(locale, { source, service: undefined })}
                    className="group flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-champagne-400 hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <span className="text-3xl" aria-hidden>{flagEmoji(code)}</span>
                    <span className="font-semibold text-navy-900 group-hover:text-champagne-600">{countryName(code, locale)}</span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* European journeys */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
        <CinematicBackdrop variant="band" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">{dict.services.title}</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              <span className="gold-text">{dict.home.europeTitle}</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-navy-100 sm:text-lg">{dict.home.europeText}</p>
            <div className="mt-8">
              <ButtonLink href={applyHref(locale, { service: "european-trips", source })} variant="gold">
                {dict.home.europeCta} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <Section>
        <Container className="max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow={dict.nav.services} title={dict.home.faqTitle} />
          </Reveal>
          <div className="mt-10 divide-y divide-mist-200 rounded-3xl border border-mist-200 bg-white">
            {dict.home.faq.map((item) => (
              <details key={item.q} className="group px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-start font-semibold text-navy-900 marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mist-100 text-champagne-600 transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-navy-600 sm:text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Final call to action */}
      <Section>
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 p-10 text-navy-950 sm:p-16">
              <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{dict.home.finalTitle}</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-800 sm:text-lg">{dict.home.finalText}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={start} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5">
                  {dict.home.finalCta} <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
                </Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-navy-900/30 px-7 py-3 font-semibold text-navy-950 transition hover:bg-white/30">
                    <MessageCircle className="size-5" aria-hidden /> {dict.home.whatsappCta}
                  </a>
                )}
              </div>
            </div>
          </Reveal>
          <p className="mt-10 text-center text-xs leading-relaxed text-navy-500">{dict.home.disclaimer}</p>
        </Container>
      </Section>
    </>
  );
}
