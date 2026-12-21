import { describe, it, expect } from "vitest";
import { guides, guideSlugs, guidesShared, findGuide, guidePageSlug } from "@/lib/guides/content";
import { sharedCopy } from "@/lib/schengen/copy";
import { evisaShared } from "@/lib/evisa/copy";
import { seoCopy } from "@/lib/seo";
import sitemap from "@/app/sitemap";

const locales = ["ar", "fr", "en"] as const;

describe("visa guides", () => {
  it("has unique, clean slugs and answers 404 for unknown ones", () => {
    expect(new Set(guideSlugs).size).toBe(guides.length);
    for (const slug of guideSlugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(guidePageSlug("/fr/guides/schengen-90-180-rule")).toBe("schengen-90-180-rule");
    expect(guidePageSlug("/fr/guides")).toBeNull();
    expect(findGuide("atlantis")).toBeUndefined();
  });

  it("gives every page a unique title and description of a length Google shows", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const l of locales) {
      titles.add(seoCopy[l].homeTitle).add(sharedCopy[l].hubMetaTitle).add(evisaShared[l].hubMetaTitle);
      descriptions.add(seoCopy[l].homeDescription).add(sharedCopy[l].hubMetaDescription).add(evisaShared[l].hubMetaDescription);
    }
    const pages = locales.flatMap((l) => [
      { where: `${l} hub`, title: guidesShared[l].hubMetaTitle, description: guidesShared[l].hubMetaDescription },
      ...guides.map((g) => ({ where: `${l} ${g.slug}`, title: g.copy[l].metaTitle, description: g.copy[l].metaDescription })),
    ]);
    for (const p of pages) {
      expect(titles.has(p.title), `duplicate title: ${p.where}`).toBe(false);
      expect(descriptions.has(p.description), `duplicate description: ${p.where}`).toBe(false);
      expect(p.title.length, `title length: ${p.where}`).toBeLessThanOrEqual(70);
      expect(p.description.length, `description length: ${p.where}`).toBeLessThanOrEqual(175);
      titles.add(p.title);
      descriptions.add(p.description);
    }
  });

  it("is complete in every language, with sections and an FAQ", () => {
    for (const g of guides) {
      for (const l of locales) {
        const t = g.copy[l];
        expect(t.h1 && t.intro && t.card, `${l} ${g.slug}`).toBeTruthy();
        expect(t.sections.length).toBeGreaterThanOrEqual(3);
        for (const s of t.sections) expect(Boolean(s.text) || (s.items?.length ?? 0) > 0, `${l} ${g.slug} ${s.title}`).toBe(true);
        expect(t.faq.length).toBeGreaterThanOrEqual(3);
      }
      // Same structure in every language, so no language is missing a section.
      expect(new Set(locales.map((l) => g.copy[l].sections.length)).size).toBe(1);
    }
  });

  it("never promises a visa or an appointment and names no visa-centre provider", () => {
    const text = JSON.stringify(guides) + JSON.stringify(guidesShared);
    expect(text).not.toMatch(/VFS|TLS ?contact|BLS|Capago/i);
    expect(text).not.toMatch(/we guarantee|nous garantissons|guaranteed visa|visa garanti|نضمن لك/i);
    for (const l of locales) expect(guidesShared[l].note.length).toBeGreaterThan(40);
  });

  it("lists the hub and every guide in the sitemap, in the three languages", () => {
    const urls = sitemap().map((e) => e.url);
    for (const l of locales) {
      expect(urls.some((u) => u.endsWith(`/${l}/guides`))).toBe(true);
      for (const slug of guideSlugs) expect(urls.some((u) => u.endsWith(`/${l}/guides/${slug}`)), `${l} ${slug}`).toBe(true);
    }
  });
});
