"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import {
  consentCookie,
  consentCopy,
  isTrackedPath,
  OPEN_CONSENT_EVENT,
  readConsent,
  type AnalyticsConsent as Consent,
} from "@/lib/analytics/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Loads gtag.js once. Called only after consent, and only on public pages. */
function loadAnalytics(measurementId: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

/**
 * Consent banner and Google Analytics loader. Renders nothing unless a valid measurement ID is configured.
 * Nothing is sent to Google before the visitor clicks "Accept".
 */
export function AnalyticsConsent({ locale, measurementId }: { locale: Locale; measurementId: string | null }) {
  const pathname = usePathname() ?? "/";
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const copy = consentCopy[locale];
  const tracked = isTrackedPath(pathname);

  useEffect(() => {
    setConsent(readConsent(document.cookie));
    const reopen = () => setConsent(null);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (measurementId && consent === "granted" && tracked) loadAnalytics(measurementId);
  }, [measurementId, consent, tracked]);

  const choose = useCallback((value: Consent) => {
    document.cookie = consentCookie(value, window.location.protocol === "https:");
    setConsent(value);
    // Withdrawing consent after Analytics has loaded: reload so the script is gone from the page.
    if (value === "denied" && window.gtag) window.location.reload();
  }, []);

  if (!measurementId || consent !== null || !tracked) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={copy.settings}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-white/10 bg-navy-950/95 p-4 text-sm text-navy-100 shadow-2xl backdrop-blur sm:p-5"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <p className="leading-relaxed">
        {copy.text}{" "}
        <Link href={`/${locale}/cookies`} className="text-gold-300 underline underline-offset-2 hover:text-gold-400">{copy.more}</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("granted")} className="rounded-full bg-gold-400 px-5 py-2 font-semibold text-navy-950 hover:bg-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300">
          {copy.accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className="rounded-full border border-white/25 px-5 py-2 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300">
          {copy.decline}
        </button>
      </div>
    </div>
  );
}

/** Footer link that shows the banner again, so a visitor can change their choice. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="hover:text-gold-300">
      {label}
    </button>
  );
}
