import type { Locale } from "@/lib/i18n/config";

/**
 * Destinations where Algerian ordinary-passport holders can usually apply online (e-visa or electronic travel
 * authorisation), as checked in December 2026. Only stable facts are stored: names and the official government
 * portal. Fees, stays and processing times change often and are confirmed with the applicant on the official portal.
 * Eligibility itself can change: every page says so and the team checks it again before any application.
 */
export interface EvisaCountry {
  slug: string;
  iso2: string;
  flag: string;
  name: Record<Locale, string>;
  /** French form after "voyager" (en Turquie, au Qatar). */
  frTo: string;
  /** The official government portal, the only place an application is filed. */
  portal: string;
  /** "eta" for an electronic travel authorisation (Kenya, Sri Lanka), "evisa" otherwise. */
  kind: "evisa" | "eta";
  /** Only some Algerian applicants qualify online (Turkey: age and third-country visa conditions). */
  conditional: boolean;
}

const c = (
  slug: string, iso2: string, flag: string, ar: string, fr: string, en: string, frTo: string, portal: string,
  kind: EvisaCountry["kind"] = "evisa", conditional = false,
): EvisaCountry => ({ slug, iso2, flag, name: { ar, fr, en }, frTo, portal, kind, conditional });

/** When the list and the portals were last checked. Shown on every page. */
export const EVISA_CHECKED = { ar: "ديسمبر 2026", fr: "décembre 2026", en: "December 2026" } as const;

/** Order: the destinations Algerian travellers ask about most often first. */
export const evisaCountries: EvisaCountry[] = [
  c("turkey", "TR", "🇹🇷", "تركيا", "Turquie", "Turkey", "en Turquie", "https://www.evisa.gov.tr", "evisa", true),
  c("azerbaijan", "AZ", "🇦🇿", "أذربيجان", "Azerbaïdjan", "Azerbaijan", "en Azerbaïdjan", "https://evisa.gov.az"),
  c("qatar", "QA", "🇶🇦", "قطر", "Qatar", "Qatar", "au Qatar", "https://www.hayya.qa"),
  c("georgia", "GE", "🇬🇪", "جورجيا", "Géorgie", "Georgia", "en Géorgie", "https://www.evisa.gov.ge"),
  c("uzbekistan", "UZ", "🇺🇿", "أوزبكستان", "Ouzbékistan", "Uzbekistan", "en Ouzbékistan", "https://e-visa.gov.uz"),
  c("kyrgyzstan", "KG", "🇰🇬", "قيرغيزستان", "Kirghizistan", "Kyrgyzstan", "au Kirghizistan", "https://www.evisa.e-gov.kg"),
  c("vietnam", "VN", "🇻🇳", "فيتنام", "Vietnam", "Vietnam", "au Vietnam", "https://evisa.gov.vn"),
  c("thailand", "TH", "🇹🇭", "تايلاند", "Thaïlande", "Thailand", "en Thaïlande", "https://www.thaievisa.go.th"),
  c("cambodia", "KH", "🇰🇭", "كمبوديا", "Cambodge", "Cambodia", "au Cambodge", "https://www.evisa.gov.kh"),
  c("sri-lanka", "LK", "🇱🇰", "سريلانكا", "Sri Lanka", "Sri Lanka", "au Sri Lanka", "https://www.eta.gov.lk", "eta"),
  c("kenya", "KE", "🇰🇪", "كينيا", "Kenya", "Kenya", "au Kenya", "https://www.etakenya.go.ke", "eta"),
  c("tanzania", "TZ", "🇹🇿", "تنزانيا", "Tanzanie", "Tanzania", "en Tanzanie", "https://visa.immigration.go.tz"),
  c("ethiopia", "ET", "🇪🇹", "إثيوبيا", "Éthiopie", "Ethiopia", "en Éthiopie", "https://www.evisa.gov.et"),
];

export const evisaSlugs = evisaCountries.map((x) => x.slug);

export function findEvisaCountry(slug: string): EvisaCountry | undefined {
  return evisaCountries.find((x) => x.slug === slug);
}

/** The portal's host name, shown as text next to the link. */
export function portalHost(country: EvisaCountry): string {
  return new URL(country.portal).host;
}

/** Matches /{locale}/e-visa/{slug} and returns the slug, so the middleware can answer 404 for an unknown one. */
const EVISA_PAGE = /^\/(ar|fr|en)\/e-visa\/([^/]+)\/?$/;

export function evisaPageSlug(pathname: string): string | null {
  const match = EVISA_PAGE.exec(pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[2]);
  } catch {
    return match[2];
  }
}
