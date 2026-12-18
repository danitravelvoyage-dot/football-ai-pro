import type { Locale } from "@/lib/i18n/config";

/** The official TikTok account. NEXT_PUBLIC_TIKTOK_URL can override it; an empty value keeps this one. */
export const DEFAULT_TIKTOK_URL = "https://www.tiktok.com/@globaltravelassi.16";

/**
 * Normalises a public TikTok profile link. Accepts a full tiktok.com/@name link (tracking parameters are dropped) or
 * an @name. Anything else returns "" so a typo never renders a broken or foreign link.
 */
export function validTiktokUrl(raw: string | undefined): string {
  const v = (raw ?? "").trim();
  if (!v) return "";
  const match = /^(?:https?:\/\/)?(?:www\.|m\.)?(?:tiktok\.com\/)?@([A-Za-z0-9._]{2,24})\/?(?:[?#].*)?$/i.exec(v);
  return match ? `https://www.tiktok.com/@${match[1]}` : "";
}

export const tiktokContactCopy: Record<Locale, { footer: string }> = {
  ar: { footer: "تابعنا على تيك توك" },
  fr: { footer: "Suivez-nous sur TikTok" },
  en: { footer: "Follow us on TikTok" },
};
