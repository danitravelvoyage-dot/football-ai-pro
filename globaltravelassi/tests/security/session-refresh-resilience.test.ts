import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";

/**
 * Regression: the middleware called Supabase on every request, so when Supabase was slow or unreachable public pages
 * hung until the 25s platform limit. Visitors without a session must not wait on Supabase at all, and signed-in
 * visitors must fall back to signed-out after a bounded wait.
 */

vi.mock("@/lib/config", async (importOriginal) => {
  const actual = await importOriginal<{ siteConfig: object }>();
  return { ...actual, siteConfig: { ...actual.siteConfig, supabaseUrl: "https://example.supabase.co", supabaseAnonKey: "anon" } };
});

const { refreshSession, hasSessionCookie } = await import("@/lib/supabase/middleware");

afterEach(() => vi.unstubAllGlobals());

describe("session refresh resilience", () => {
  it("recognises Supabase auth cookies, including chunked ones", () => {
    expect(hasSessionCookie(new NextRequest("http://localhost/en"))).toBe(false);
    expect(hasSessionCookie(new NextRequest("http://localhost/en", { headers: { cookie: "NEXT_LOCALE=en; gta_analytics_consent=granted" } }))).toBe(false);
    expect(hasSessionCookie(new NextRequest("http://localhost/en", { headers: { cookie: "sb-abc-auth-token=x" } }))).toBe(true);
    expect(hasSessionCookie(new NextRequest("http://localhost/en", { headers: { cookie: "sb-abc-auth-token.0=x" } }))).toBe(true);
  });

  it("does not contact Supabase for a visitor without a session", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const result = await refreshSession(new NextRequest("http://localhost/en"));
    expect(result).toEqual({ user: null, cookies: [] });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("treats a signed-in visitor as signed out when Supabase is unreachable", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("fetch failed"); }));
    const session = encodeURIComponent(JSON.stringify({ access_token: "a.b.c", refresh_token: "r", expires_at: 1, token_type: "bearer", user: { id: "u1" } }));
    const result = await refreshSession(new NextRequest("http://localhost/en", { headers: { cookie: `sb-example-auth-token=${session}` } }));
    expect(result.user).toBeNull();
  });
});
