import { describe, expect, it } from "vitest";
import {
  ANALYTICS_CONSENT_COOKIE,
  consentCookie,
  consentCopy,
  isTrackedPath,
  readConsent,
  validMeasurementId,
} from "@/lib/analytics/consent";
import { buildCsp } from "@/lib/security/csp";
import { legal } from "@/lib/legal/content";

describe("Google Analytics consent", () => {
  it("accepts only real GA4 measurement IDs", () => {
    expect(validMeasurementId("G-ABC123XYZ9")).toBe("G-ABC123XYZ9");
    expect(validMeasurementId(" g-abc123xyz9 ")).toBe("G-ABC123XYZ9");
    expect(validMeasurementId("")).toBeNull();
    expect(validMeasurementId(undefined)).toBeNull();
    expect(validMeasurementId("UA-12345-1")).toBeNull();
    expect(validMeasurementId("G-ABC&x=<script>")).toBeNull();
  });

  it("treats a missing or unknown cookie as undecided", () => {
    expect(readConsent("")).toBeNull();
    expect(readConsent("other=1")).toBeNull();
    expect(readConsent(`${ANALYTICS_CONSENT_COOKIE}=maybe`)).toBeNull();
    expect(readConsent(`a=1; ${ANALYTICS_CONSENT_COOKIE}=granted; b=2`)).toBe("granted");
    expect(readConsent(`${ANALYTICS_CONSENT_COOKIE}=denied`)).toBe("denied");
  });

  it("writes a first-party cookie that lasts 180 days, Secure on https", () => {
    expect(consentCookie("granted", true)).toBe(`${ANALYTICS_CONSENT_COOKIE}=granted; Max-Age=15552000; Path=/; SameSite=Lax; Secure`);
    expect(consentCookie("denied", false)).not.toContain("Secure");
  });

  it("never measures account, request, sign-in, document or admin pages", () => {
    for (const l of ["ar", "fr", "en"]) {
      expect(isTrackedPath(`/${l}`)).toBe(true);
      expect(isTrackedPath(`/${l}/services/e-visa`)).toBe(true);
      for (const p of ["dashboard", "dashboard/requests/1", "apply", "admin", "admin/applications", "auth/login", "documents/1"]) {
        expect(isTrackedPath(`/${l}/${p}`), p).toBe(false);
      }
    }
  });

  it("has banner text in every language", () => {
    for (const c of Object.values(consentCopy)) {
      expect(c.text.length).toBeGreaterThan(40);
      expect(c.accept && c.decline && c.settings).toBeTruthy();
    }
  });

  it("allows Google Analytics in the security policy only when it is configured", () => {
    const off = buildCsp("n", { projectUrl: "", development: false });
    const on = buildCsp("n", { projectUrl: "", development: false, analytics: true });
    expect(off).not.toContain("google-analytics.com");
    expect(on).toMatch(/connect-src [^;]*https:\/\/\*\.google-analytics\.com/);
    expect(on).toMatch(/img-src [^;]*https:\/\/\*\.googletagmanager\.com/);
    expect(on).toContain("script-src 'self' 'nonce-n' 'strict-dynamic'");
  });

  it("the cookie and privacy pages describe Google Analytics and the consent cookie in every language", () => {
    for (const l of ["ar", "fr", "en"] as const) {
      const cookies = legal[l].cookies.sections.flatMap((s) => [s.heading, ...s.paragraphs]).join("\n");
      const privacy = legal[l].privacy.sections.flatMap((s) => s.paragraphs).join("\n");
      expect(cookies, l).toContain("Google Analytics");
      expect(cookies, l).toContain(ANALYTICS_CONSENT_COOKIE);
      expect(cookies, l).toContain("_ga");
      expect(privacy, l).toContain("Google Analytics");
    }
  });
});
