import type { Locale } from "@/lib/i18n/config";

/**
 * Normalises the public Telegram link (group, channel or invite). Accepts a full t.me link, a bare t.me path or an
 * @username. Anything else returns "" so a typo never renders a broken or foreign link.
 */
export function validTelegramUrl(raw: string | undefined): string {
  let v = (raw ?? "").trim();
  if (!v) return "";
  if (v.startsWith("@")) v = `https://t.me/${v.slice(1)}`;
  v = v.replace(/^http:\/\//i, "https://").replace(/^(https:\/\/)?(www\.)?(telegram\.me|t\.me)\//i, "https://t.me/");
  if (!/^https:\/\//.test(v)) v = `https://t.me/${v}`;
  v = v.replace(/\/$/, "");
  const username = /^https:\/\/t\.me\/[A-Za-z][A-Za-z0-9_]{4,31}$/;
  const invite = /^https:\/\/t\.me\/(\+|joinchat\/)[A-Za-z0-9_-]{8,64}$/;
  return username.test(v) || invite.test(v) ? v : "";
}

export const telegramCopy: Record<Locale, { button: string; footer: string }> = {
  ar: { button: "تيليغرام", footer: "انضم إلى قناتنا على تيليغرام" },
  fr: { button: "Telegram", footer: "Rejoignez-nous sur Telegram" },
  en: { button: "Telegram", footer: "Join us on Telegram" },
};
