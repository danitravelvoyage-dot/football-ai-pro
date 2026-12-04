import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

/**
 * Search titles and descriptions, written around what people in Algeria type into Google: France visa appointment,
 * Schengen visa, visa file, e-visa, hotel and flight booking for a visa. Titles stay under about 65 characters and
 * descriptions under about 160, so Google shows them whole. No promise of a visa or a slot: the copy stays honest.
 */
export const seoCopy: Record<Locale, { homeTitle: string; homeDescription: string; servicesTitle: string; servicesDescription: string; serviceSuffix: string }> = {
  ar: {
    homeTitle: "موعد تأشيرة فرنسا وفيزا شنغن من الجزائر | GLOBALTRAVELASSI",
    homeDescription: "وكالة مرافقة للتأشيرة في الجزائر: موعد فيزا فرنسا، ملف تأشيرة شنغن، تأشيرة إلكترونية، حجز فندق وطيران للفيزا وبرنامج سفر. سجّل وقدّم طلبك أونلاين.",
    servicesTitle: "خدمات التأشيرة والسفر في الجزائر: موعد فيزا، ملف، حجز فندق وطيران",
    servicesDescription: "كل خدماتنا: موعد تأشيرة فرنسا، مواعيد تأشيرات الدول الأخرى، استشارة وملف التأشيرة، التأشيرة الإلكترونية، حجز الطيران والفنادق وبرامج السفر.",
    serviceSuffix: "الجزائر",
  },
  fr: {
    homeTitle: "Rendez-vous visa France et visa Schengen en Algérie | GLOBALTRAVELASSI",
    homeDescription: "Agence d’accompagnement visa en Algérie : rendez-vous visa France, dossier visa Schengen, e-visa, réservation d’hôtel et de vol pour le visa, itinéraire. Demande en ligne.",
    servicesTitle: "Services visa et voyage en Algérie : rendez-vous, dossier, hôtel, vol",
    servicesDescription: "Tous nos services : rendez-vous visa France, rendez-vous pour d’autres pays, conseil et dossier de visa, e-visa, réservation de vols et d’hôtels, itinéraires de voyage.",
    serviceSuffix: "Algérie",
  },
  en: {
    homeTitle: "France and Schengen visa appointments from Algeria | GLOBALTRAVELASSI",
    homeDescription: "Visa assistance agency in Algeria: France visa appointments, Schengen visa files, e-visas, hotel and flight bookings for your visa, travel itineraries. Apply online.",
    servicesTitle: "Visa and travel services in Algeria: appointments, files, hotels, flights",
    servicesDescription: "All our services: France visa appointments, appointments for other countries, visa advice and file assistance, e-visas, flight and hotel bookings, travel itineraries.",
    serviceSuffix: "Algeria",
  },
};

/** Canonical URL and language alternates (with x-default) for a public path such as "" or "/services". */
export function seoAlternates(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, `${siteConfig.siteUrl}/${l}${path}`]));
  languages["x-default"] = `${siteConfig.siteUrl}/${defaultLocale}${path}`;
  return { canonical: `${siteConfig.siteUrl}/${locale}${path}`, languages };
}

export const ogLocale = (locale: Locale) => (locale === "ar" ? "ar_DZ" : locale === "fr" ? "fr_DZ" : "en_GB");
