/** Countries offered in the request form (ISO 3166-1 alpha-2). North Africa first. */
export const countryCodes = [
  "DZ", "MA", "TN", "LY", "EG", "MR",
  "FR", "ES", "IT", "DE", "BE", "NL", "PT", "GB", "CH", "AT", "GR", "HR", "BA", "IE", "SE", "NO", "DK", "PL", "CZ", "HU", "RO",
  "SK", "SI", "BG", "FI", "IS", "EE", "LV", "LT", "LU", "MT", "LI",
  "TR", "SA", "AE", "QA", "KW", "OM", "JO", "LB", "PS", "IQ", "AZ", "GE", "UZ", "KG",
  "US", "CA", "BR", "MX", "AR",
  "CN", "JP", "KR", "IN", "MY", "ID", "TH", "VN", "KH", "LK", "SG", "AU", "NZ", "ZA", "SN", "CI", "ML", "NG", "KE", "TZ", "ET",
] as const;

export type CountryCode = (typeof countryCodes)[number];

export function isCountryCode(value: string): value is CountryCode {
  return (countryCodes as readonly string[]).includes(value);
}
