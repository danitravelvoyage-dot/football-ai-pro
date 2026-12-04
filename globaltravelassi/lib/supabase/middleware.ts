import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import { siteConfig } from "@/lib/config";

export interface SessionCookie {
  name: string;
  value: string;
  options?: CookieOptions;
}

export interface SessionRefresh {
  user: User | null;
  /** Cookies the refresh wrote. The caller sets them on the response it returns, so the browser keeps the new session. */
  cookies: SessionCookie[];
}

/**
 * Refreshes the Supabase session and returns the signed-in user (or null). Uses getUser(), which validates the token
 * with Supabase.
 *
 * Refreshed cookies are written to the request too. The caller must build the headers it forwards to the page AFTER
 * this call, so server components see the refreshed session instead of the expired one.
 */
/** The Supabase auth cookies are named `sb-<project ref>-auth-token`, possibly split into `.0`, `.1` chunks. */
export function hasSessionCookie(request: Pick<NextRequest, "cookies">): boolean {
  return request.cookies.getAll().some(({ name }) => name.startsWith("sb-") && name.includes("-auth-token"));
}

/** How long the middleware waits for Supabase before treating the visitor as signed out. */
export const SESSION_REFRESH_TIMEOUT_MS = 5000;

export async function refreshSession(request: NextRequest): Promise<SessionRefresh> {
  // Visitors without a session cookie (most visitors, and every search engine crawler) are signed out. Skipping the
  // network call keeps public pages fast and working even when Supabase is slow or unreachable.
  if (!hasSessionCookie(request)) return { user: null, cookies: [] };

  const written: SessionCookie[] = [];
  const supabase = createServerClient(siteConfig.supabaseUrl, siteConfig.supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        written.push(...cookiesToSet);
      },
    },
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    // supabase-js retries a failed token refresh with backoff, so bound the whole call, not each request.
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("session refresh timed out")), SESSION_REFRESH_TIMEOUT_MS);
    });
    const { data, error } = await Promise.race([supabase.auth.getUser(), deadline]);
    return { user: error ? null : data.user, cookies: written };
  } catch {
    // Timeout or network failure: treat as signed out rather than hanging the page.
    return { user: null, cookies: [] };
  } finally {
    clearTimeout(timer);
  }
}
