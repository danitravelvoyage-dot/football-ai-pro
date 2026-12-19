import { describe, it, expect } from "vitest";
import { evisaCountries, evisaSlugs, evisaPageSlug, findEvisaCountry, portalHost } from "@/lib/evisa/countries";
import { evisaCopy, evisaShared } from "@/lib/evisa/copy";
import { countryCopy, sharedCopy } from "@/lib/schengen/copy";
import { schengenCountries } from "@/lib/schengen/countries";
import { seoCopy } from "@/lib/seo";
import { isCountryCode } from "@/lib/countries";
import { applyHref } from "@/lib/catalog";

const locales = ["ar", "fr", "en"] as const;

describe("e-visa destinations", () => {
  it("lists each destination once, with a clean slug and a form country code", () => {
    expect(new Set(evisaSlugs).size).toBe(evisaCountries.length);
    expect(new Set(evisaCountries.map((c) => c.iso2)).size).toBe(evisaCountries.length);
    for (const c of evisaCountries) {
      expect(c.slug).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(isCountryCode(c.iso2), c.iso2).toBe(true);
    }
  });

  it("points only to official government portals over https", () => {
    for (const c of evisaCountries) {
      const url = new URL(c.portal);
      expect(url.protocol).toBe("https:");
      expect(portalHost(c), c.slug).toMatch(/\.(gov|go|gov\.[a-z]{2}|go\.[a-z]{2}|e-gov\.kg|immigration\.go\.tz)$|^www\.hayya\.qa$|\.gov\.[a-z]{2}$|\.go\.[a-z]{2}$/);
    }
  });

  it("marks Turkey as conditional only", () => {
    expect(evisaCountries.filter((c) => c.conditional).map((c) => c.slug)).toEqual(["turkey"]);
  });

  it("answers 404 for unknown slugs through the middleware helper", () => {
    expect(evisaPageSlug("/fr/e-visa/turkey")).toBe("turkey");
    expect(evisaPageSlug("/ar/e-visa/")).toBeNull();
    expect(findEvisaCountry("atlantis")).toBeUndefined();
  });

  it("preselects the e-visa service and the destination in the request form", () => {
    expect(applyHref("fr", { service: "e-visa", destination: "TR" })).toBe("/fr/apply?service=e-visa&destination=TR");
  });
});

describe("e-visa page copy", () => {
  it("gives every page a unique title and description of a length Google shows, unique across the site", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const add = (title: string, description: string, where: string) => {
      expect(titles.has(title), `duplicate title: ${where}`).toBe(false);
      expect(descriptions.has(description), `duplicate description: ${where}`).toBe(false);
      expect(title.length, `title length: ${where}`).toBeLessThanOrEqual(70);
      expect(description.length, `description length: ${where}`).toBeLessThanOrEqual(175);
      titles.add(title);
      descriptions.add(description);
    };
    for (const l of locales) {
      // Existing pages: only checked for clashes here (their length is covered by tests/schengen.test.ts).
      titles.add(seoCopy[l].homeTitle).add(sharedCopy[l].hubMetaTitle);
      descriptions.add(seoCopy[l].homeDescription).add(sharedCopy[l].hubMetaDescription);
      for (const c of schengenCountries) {
        const t = countryCopy(c, l);
        titles.add(t.metaTitle);
        descriptions.add(t.metaDescription);
      }
      add(evisaShared[l].hubMetaTitle, evisaShared[l].hubMetaDescription, `${l} e-visa hub`);
      for (const c of evisaCountries) {
        const t = evisaCopy(c, l);
        add(t.metaTitle, t.metaDescription, `${l} ${c.slug}`);
      }
    }
  });

  it("names the destination and its official portal on every page", () => {
    for (const l of locales) for (const c of evisaCountries) {
      const t = evisaCopy(c, l);
      expect(t.h1, `${l} ${c.slug}`).toContain(c.name[l]);
      expect(t.warning, `${l} ${c.slug}`).toContain(portalHost(c));
      expect(t.faq.length).toBeGreaterThanOrEqual(4);
      expect(t.process.length).toBe(5);
    }
  });

  it("never promises a visa or names a visa centre", () => {
    const banned = [/garanti(?!ssez)/i, /\bguarantee[sd]?\b(?! approval\?)/i, /مضمون/, /نضمن(?! قبول)/, /\bvfs\b/i, /tlscontact/i, /\bbls\b/i, /capago/i, /taux de réussite/i, /success rate/i, /100 ?%/];
    const texts: string[] = [];
    for (const l of locales) {
      const s = evisaShared[l];
      texts.push(s.hubIntro, s.hubNote, s.ctaText, s.hubMetaDescription);
      for (const c of evisaCountries) {
        const t = evisaCopy(c, l);
        texts.push(t.intro, t.conditions, t.warning, t.metaDescription, ...t.help, ...t.process, ...t.docs);
      }
    }
    for (const text of texts) for (const re of banned) expect(re.test(text), `${re} in: ${text}`).toBe(false);
  });

  it("keeps the disclaimer: private service, decision by the authorities, no guarantee", () => {
    expect(evisaShared.fr.disclaimer).toMatch(/ni ambassade, ni consulat/);
    expect(evisaShared.en.disclaimer).toMatch(/not an embassy, a consulate/);
    expect(evisaShared.ar.disclaimer).toMatch(/ليست سفارة ولا قنصلية/);
    for (const l of locales) expect(evisaShared[l].disclaimer.length).toBeGreaterThan(100);
  });
});
