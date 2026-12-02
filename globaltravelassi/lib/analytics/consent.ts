/**
 * Google Analytics consent. Analytics loads only after a visitor accepts, never before, and never on private pages.
 * The choice is kept in a first-party cookie so the banner is not shown again; a visitor can change it at any time
 * from the footer ("Cookie settings").
 */

export const ANALYTICS_CONSENT_COOKIE = "gta_analytics_consent";
/** 180 days, in seconds. */
export const ANALYTICS_CONSENT_MAX_AGE = 60 * 60 * 24 * 180;
/** Fired by the footer button to show the banner again. */
export const OPEN_CONSENT_EVENT = "gta:open-cookie-settings";

export type AnalyticsConsent = "granted" | "denied";

/** GA4 measurement IDs look like G-XXXXXXXXXX. Anything else is ignored, so a typo cannot inject a script URL. */
export function validMeasurementId(raw: string | undefined | null): string | null {
  const id = (raw ?? "").trim().toUpperCase();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
}

/** Reads the consent value from a document.cookie string. Unknown or missing values mean "not decided yet". */
export function readConsent(cookieHeader: string): AnalyticsConsent | null {
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name !== ANALYTICS_CONSENT_COOKIE) continue;
    const value = rest.join("=");
    return value === "granted" || value === "denied" ? value : null;
  }
  return null;
}

export function consentCookie(value: AnalyticsConsent, secure: boolean): string {
  return `${ANALYTICS_CONSENT_COOKIE}=${value}; Max-Age=${ANALYTICS_CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure ? "; Secure" : ""}`;
}

/** Customer, admin and sign-in pages are never measured. Only the public site is. */
const PRIVATE = /^\/(ar|fr|en)\/(dashboard|apply|admin|auth|documents)(\/|$)/;
export function isTrackedPath(pathname: string): boolean {
  return !PRIVATE.test(pathname);
}

export const consentCopy = {
  ar: {
    text: "نستخدم Google Analytics لقياس عدد الزوار والصفحات الأكثر زيارة، فقط إذا وافقت. لا يُستخدم في صفحات حسابك أو الطلبات.",
    accept: "قبول",
    decline: "رفض",
    more: "سياسة ملفات الارتباط",
    settings: "إعدادات ملفات الارتباط",
  },
  fr: {
    text: "Nous utilisons Google Analytics pour mesurer la fréquentation et les pages les plus consultées, uniquement avec votre accord. Il n’est jamais utilisé dans votre espace client ni dans les demandes.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Politique de cookies",
    settings: "Paramètres des cookies",
  },
  en: {
    text: "We use Google Analytics to count visits and see which pages are popular, only if you agree. It is never used in your account or on request pages.",
    accept: "Accept",
    decline: "Decline",
    more: "Cookie notice",
    settings: "Cookie settings",
  },
} as const;
