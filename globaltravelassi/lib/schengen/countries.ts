import type { Locale } from "@/lib/i18n/config";

/**
 * The 29 Schengen states. Only stable, public facts are stored here (names, capital, currency, EU membership, the year
 * the state started applying the Schengen rules). Nothing here describes appointment availability, a visa centre or an
 * embassy arrangement: those change and are confirmed with the applicant from the official source.
 */
export interface SchengenCountry {
  slug: string;
  iso2: string;
  flag: string;
  name: Record<Locale, string>;
  /** French form after "voyager" (en Espagne, au Portugal, aux Pays-Bas, à Malte). */
  frTo: string;
  /** English name with its article where one is needed (the Netherlands). */
  enThe: string;
  capital: Record<Locale, string>;
  currency: "EUR" | "CHF" | "PLN" | "CZK" | "HUF" | "RON" | "DKK" | "SEK" | "NOK" | "ISK";
  euMember: boolean;
  schengenSince: number;
}

const c = (
  slug: string, iso2: string, flag: string,
  ar: string, fr: string, en: string, frTo: string, enThe: string,
  capAr: string, capFr: string, capEn: string,
  currency: SchengenCountry["currency"], euMember: boolean, schengenSince: number,
): SchengenCountry => ({ slug, iso2, flag, name: { ar, fr, en }, frTo, enThe, capital: { ar: capAr, fr: capFr, en: capEn }, currency, euMember, schengenSince });

/** Order: the destinations Algerian applicants ask about most often first, then the others. */
export const schengenCountries: SchengenCountry[] = [
  c("spain", "ES", "🇪🇸", "إسبانيا", "Espagne", "Spain", "en Espagne", "Spain", "مدريد", "Madrid", "Madrid", "EUR", true, 1995),
  c("portugal", "PT", "🇵🇹", "البرتغال", "Portugal", "Portugal", "au Portugal", "Portugal", "لشبونة", "Lisbonne", "Lisbon", "EUR", true, 1995),
  c("france", "FR", "🇫🇷", "فرنسا", "France", "France", "en France", "France", "باريس", "Paris", "Paris", "EUR", true, 1995),
  c("italy", "IT", "🇮🇹", "إيطاليا", "Italie", "Italy", "en Italie", "Italy", "روما", "Rome", "Rome", "EUR", true, 1997),
  c("germany", "DE", "🇩🇪", "ألمانيا", "Allemagne", "Germany", "en Allemagne", "Germany", "برلين", "Berlin", "Berlin", "EUR", true, 1995),
  c("netherlands", "NL", "🇳🇱", "هولندا", "Pays-Bas", "Netherlands", "aux Pays-Bas", "the Netherlands", "أمستردام", "Amsterdam", "Amsterdam", "EUR", true, 1995),
  c("belgium", "BE", "🇧🇪", "بلجيكا", "Belgique", "Belgium", "en Belgique", "Belgium", "بروكسل", "Bruxelles", "Brussels", "EUR", true, 1995),
  c("switzerland", "CH", "🇨🇭", "سويسرا", "Suisse", "Switzerland", "en Suisse", "Switzerland", "برن", "Berne", "Bern", "CHF", false, 2008),
  c("austria", "AT", "🇦🇹", "النمسا", "Autriche", "Austria", "en Autriche", "Austria", "فيينا", "Vienne", "Vienna", "EUR", true, 1997),
  c("greece", "GR", "🇬🇷", "اليونان", "Grèce", "Greece", "en Grèce", "Greece", "أثينا", "Athènes", "Athens", "EUR", true, 2000),
  c("poland", "PL", "🇵🇱", "بولندا", "Pologne", "Poland", "en Pologne", "Poland", "وارسو", "Varsovie", "Warsaw", "PLN", true, 2007),
  c("czech-republic", "CZ", "🇨🇿", "التشيك", "République tchèque", "Czech Republic", "en République tchèque", "the Czech Republic", "براغ", "Prague", "Prague", "CZK", true, 2007),
  c("hungary", "HU", "🇭🇺", "المجر", "Hongrie", "Hungary", "en Hongrie", "Hungary", "بودابست", "Budapest", "Budapest", "HUF", true, 2007),
  c("slovakia", "SK", "🇸🇰", "سلوفاكيا", "Slovaquie", "Slovakia", "en Slovaquie", "Slovakia", "براتيسلافا", "Bratislava", "Bratislava", "EUR", true, 2007),
  c("slovenia", "SI", "🇸🇮", "سلوفينيا", "Slovénie", "Slovenia", "en Slovénie", "Slovenia", "ليوبليانا", "Ljubljana", "Ljubljana", "EUR", true, 2007),
  c("croatia", "HR", "🇭🇷", "كرواتيا", "Croatie", "Croatia", "en Croatie", "Croatia", "زغرب", "Zagreb", "Zagreb", "EUR", true, 2023),
  c("romania", "RO", "🇷🇴", "رومانيا", "Roumanie", "Romania", "en Roumanie", "Romania", "بوخارست", "Bucarest", "Bucharest", "RON", true, 2025),
  c("bulgaria", "BG", "🇧🇬", "بلغاريا", "Bulgarie", "Bulgaria", "en Bulgarie", "Bulgaria", "صوفيا", "Sofia", "Sofia", "EUR", true, 2025),
  c("denmark", "DK", "🇩🇰", "الدنمارك", "Danemark", "Denmark", "au Danemark", "Denmark", "كوبنهاغن", "Copenhague", "Copenhagen", "DKK", true, 2001),
  c("sweden", "SE", "🇸🇪", "السويد", "Suède", "Sweden", "en Suède", "Sweden", "ستوكهولم", "Stockholm", "Stockholm", "SEK", true, 2001),
  c("norway", "NO", "🇳🇴", "النرويج", "Norvège", "Norway", "en Norvège", "Norway", "أوسلو", "Oslo", "Oslo", "NOK", false, 2001),
  c("finland", "FI", "🇫🇮", "فنلندا", "Finlande", "Finland", "en Finlande", "Finland", "هلسنكي", "Helsinki", "Helsinki", "EUR", true, 2001),
  c("iceland", "IS", "🇮🇸", "آيسلندا", "Islande", "Iceland", "en Islande", "Iceland", "ريكيافيك", "Reykjavik", "Reykjavik", "ISK", false, 2001),
  c("estonia", "EE", "🇪🇪", "إستونيا", "Estonie", "Estonia", "en Estonie", "Estonia", "تالين", "Tallinn", "Tallinn", "EUR", true, 2007),
  c("latvia", "LV", "🇱🇻", "لاتفيا", "Lettonie", "Latvia", "en Lettonie", "Latvia", "ريغا", "Riga", "Riga", "EUR", true, 2007),
  c("lithuania", "LT", "🇱🇹", "ليتوانيا", "Lituanie", "Lithuania", "en Lituanie", "Lithuania", "فيلنيوس", "Vilnius", "Vilnius", "EUR", true, 2007),
  c("luxembourg", "LU", "🇱🇺", "لوكسمبورغ", "Luxembourg", "Luxembourg", "au Luxembourg", "Luxembourg", "لوكسمبورغ", "Luxembourg", "Luxembourg", "EUR", true, 1995),
  c("malta", "MT", "🇲🇹", "مالطا", "Malte", "Malta", "à Malte", "Malta", "فاليتا", "La Valette", "Valletta", "EUR", true, 2007),
  c("liechtenstein", "LI", "🇱🇮", "ليختنشتاين", "Liechtenstein", "Liechtenstein", "au Liechtenstein", "Liechtenstein", "فادوز", "Vaduz", "Vaduz", "CHF", false, 2011),
];

export const schengenSlugs = schengenCountries.map((x) => x.slug);

export function findSchengenCountry(slug: string): SchengenCountry | undefined {
  return schengenCountries.find((x) => x.slug === slug);
}

/** The service the apply form preselects for a country page. */
export function applyServiceFor(country: SchengenCountry): string {
  return country.slug === "france" ? "france-visa-appointment" : "appointment-assistance";
}

/** Matches /{locale}/schengen-visa/{slug} and returns the slug, so the middleware can answer 404 for an unknown one. */
const SCHENGEN_PAGE = /^\/(ar|fr|en)\/schengen-visa\/([^/]+)\/?$/;

export function schengenPageSlug(pathname: string): string | null {
  const match = SCHENGEN_PAGE.exec(pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[2]);
  } catch {
    return match[2];
  }
}
