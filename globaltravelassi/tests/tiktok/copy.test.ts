import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/config";
import { tiktokCopy } from "@/lib/tiktok/copy";

describe("TikTok landing copy", () => {
  it("has the same structure in every language", () => {
    for (const locale of locales) {
      const t = tiktokCopy[locale];
      expect(t.checklist).toHaveLength(tiktokCopy.fr.checklist.length);
      expect(t.rules).toHaveLength(tiktokCopy.fr.rules.length);
      expect(t.metaTitle.length).toBeLessThanOrEqual(65);
      expect(t.metaDescription.length).toBeLessThanOrEqual(170);
    }
  });

  it("makes no promise and names no visa-centre provider", () => {
    const text = JSON.stringify(tiktokCopy).toLowerCase();
    for (const banned of ["garanti", "guarantee", "مضمون", "vfs", "tlscontact", "bls", "capago", "success rate", "taux de réussite"]) {
      expect(text).not.toContain(banned);
    }
  });
});
