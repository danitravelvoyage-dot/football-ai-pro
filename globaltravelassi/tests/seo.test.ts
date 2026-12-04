import { describe, it, expect } from "vitest";
import { seoAlternates, seoCopy } from "@/lib/seo";

describe("search titles and descriptions", () => {
  it("fit what Google shows and carry the main keywords in each language", () => {
    const keywords = { ar: ["تأشيرة فرنسا", "شنغن", "الجزائر"], fr: ["visa France", "Schengen", "Algérie"], en: ["France", "Schengen", "Algeria"] } as const;
    for (const l of ["ar", "fr", "en"] as const) {
      const c = seoCopy[l];
      expect(c.homeTitle.length, `${l} title`).toBeLessThanOrEqual(75);
      expect(c.homeDescription.length, `${l} description`).toBeLessThanOrEqual(175);
      expect(c.servicesDescription.length, `${l} services description`).toBeLessThanOrEqual(175);
      for (const k of keywords[l]) expect(c.homeTitle + c.homeDescription, `${l}: ${k}`).toContain(k);
    }
  });

  it("never promises a visa", () => {
    for (const l of ["ar", "fr", "en"] as const) {
      expect(JSON.stringify(seoCopy[l])).not.toMatch(/garanti|guarantee|مضمون|نضمن/i);
    }
  });

  it("gives a canonical URL, every language and an x-default", () => {
    const a = seoAlternates("fr", "/services");
    expect(String(a.canonical)).toMatch(/\/fr\/services$/);
    const langs = a.languages as Record<string, string>;
    expect(Object.keys(langs).sort()).toEqual(["ar", "en", "fr", "x-default"]);
    expect(langs["x-default"]).toMatch(/\/ar\/services$/);
  });
});
