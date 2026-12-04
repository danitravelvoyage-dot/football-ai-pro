import { describe, it, expect } from "vitest";
import { validTelegramUrl, telegramCopy } from "@/lib/contact/telegram";

describe("Telegram link", () => {
  it("accepts public names in every usual form", () => {
    for (const raw of ["https://t.me/globaltravelassi", "t.me/globaltravelassi", "@globaltravelassi", "globaltravelassi", "http://telegram.me/globaltravelassi/", " https://www.t.me/globaltravelassi "]) {
      expect(validTelegramUrl(raw), raw).toBe("https://t.me/globaltravelassi");
    }
  });

  it("accepts invite links", () => {
    expect(validTelegramUrl("https://t.me/+AbCdEf123456")).toBe("https://t.me/+AbCdEf123456");
    expect(validTelegramUrl("https://t.me/joinchat/AbCdEf123456")).toBe("https://t.me/joinchat/AbCdEf123456");
  });

  it("refuses empty, foreign or malformed values", () => {
    for (const raw of [undefined, "", "   ", "https://evil.example/globaltravelassi", "https://t.me/ab", "https://t.me/name with space", "javascript:alert(1)", "https://t.me/globaltravelassi?x=<script>"]) {
      expect(validTelegramUrl(raw as string | undefined), String(raw)).toBe("");
    }
  });

  it("has labels in Arabic, French and English", () => {
    for (const l of ["ar", "fr", "en"] as const) {
      expect(telegramCopy[l].button.length).toBeGreaterThan(0);
      expect(telegramCopy[l].footer.length).toBeGreaterThan(0);
    }
  });
});
