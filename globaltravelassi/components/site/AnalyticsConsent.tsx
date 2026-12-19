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
      className="fixed inset-x-3 bottom-[84px] z-50 mx-auto flex max-w-2xl flex-col gap-2 rounded-2xl border border-navy-800 bg-paper-50 p-3 text-xs text-navy-700 shadow-xl sm:flex-row sm:items-center sm:gap-4 md:bottom-3 md:text-sm"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <p className="line-clamp-2 flex-1 leading-relaxed sm:line-clamp-none">
        {copy.text}{" "}
        <Link href={`/${locale}/cookies`} className="font-semibold text-stamp-500 underline underline-offset-2">{copy.more}</Link>
      </p>
      <div className="flex shrink-0 gap-2">
        <button type="button" onClick={() => choose("granted")} className="flex-1 rounded-xl bg-navy-800 px-4 py-2 font-semibold text-paper-100 hover:bg-navy-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500">
          {copy.accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className="flex-1 rounded-xl border border-navy-800 px-4 py-2 font-semibold text-navy-800 hover:bg-paper-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500">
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
