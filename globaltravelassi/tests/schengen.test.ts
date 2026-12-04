import { describe, it, expect } from "vitest";
import { schengenCountries, schengenSlugs, applyServiceFor, findSchengenCountry } from "@/lib/schengen/countries";
import { countryCopy, sharedCopy } from "@/lib/schengen/copy";
import { seoCopy } from "@/lib/seo";
import { isCountryCode } from "@/lib/countries";
import { applyHref } from "@/lib/catalog";

const locales = ["ar", "fr", "en"] as const;

describe("Schengen country data", () => {
  it("lists the 29 Schengen states once each", () => {
    expect(schengenCountries).toHaveLength(29);
    expect(new Set(schengenSlugs).size).toBe(29);
    expect(new Set(schengenCountries.map((c) => c.iso2)).size).toBe(29);
    for (const slug of schengenSlugs) expect(slug).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it("marks exactly the four non-EU members", () => {
    expect(schengenCountries.filter((c) => !c.euMember).map((c) => c.slug).sort()).toEqual(["iceland", "liechtenstein", "norway", "switzerland"]);
  });

  it("has every country in the request form, so the destination can be preselected", () => {
    for (const c of schengenCountries) expect(isCountryCode(c.iso2), c.iso2).toBe(true);
  });

  it("names every country in the three languages", () => {
    for (const c of schengenCountries) for (const l of locales) {
      expect(c.name[l].length, `${c.slug} ${l}`).toBeGreaterThan(2);
      expect(c.capital[l].length, `${c.slug} capital ${l}`).toBeGreaterThan(2);
    }
  });

  it("sends France to its dedicated service and the others to appointment assistance", () => {
    expect(applyServiceFor(findSchengenCountry("france")!)).toBe("france-visa-appointment");
    expect(applyServiceFor(findSchengenCountry("spain")!)).toBe("appointment-assistance");
    expect(applyHref("fr", { service: "appointment-assistance", destination: "ES" })).toBe("/fr/apply?service=appointment-assistance&destination=ES");
  });
});

describe("Schengen page copy", () => {
  it("gives every page a unique title and description, of a length Google shows", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const add = (title: string, description: string, where: string) => {
      expect(titles.has(title), `duplicate title: ${where}`).toBe(false);
      expect(descriptions.has(description), `duplicate description: ${where}`).toBe(false);
      expect(title.length, `title length: ${where}`).toBeLessThanOrEqual(80);
      expect(description.length, `description length: ${where}`).toBeLessThanOrEqual(175);
      titles.add(title);
      descriptions.add(description);
    };
    for (const l of locales) {
      add(seoCopy[l].homeTitle, seoCopy[l].homeDescription, `${l} home`);
      add(seoCopy[l].servicesTitle, seoCopy[l].servicesDescription, `${l} services`);
      add(sharedCopy[l].hubMetaTitle, sharedCopy[l].hubMetaDescription, `${l} hub`);
      for (const c of schengenCountries) {
        const t = countryCopy(c, l);
        add(t.metaTitle, t.metaDescription, `${l} ${c.slug}`);
      }
    }
    expect(titles.size).toBe(3 * (3 + 29));
  });

  it("puts the country keyword in the title, the heading and the description", () => {
    for (const l of locales) for (const c of schengenCountries) {
      const t = countryCopy(c, l);
      for (const field of [t.metaTitle, t.h1, t.metaDescription]) expect(field, `${l} ${c.slug}`).toContain(c.name[l]);
    }
  });

  it("states the common Schengen rules correctly in every language", () => {
    for (const l of locales) {
      const t = JSON.stringify(countryCopy(findSchengenCountry("spain")!, l));
      for (const fact of ["90", "45", "180", "15", "30", "6"]) expect(t, `${l}: ${fact}`).toContain(fact);
    }
  });

  it("never promises a slot or a visa, and says so on every page", () => {
    const affirmative = /(we guarantee|guaranteed appointment|appointment guaranteed|nous garantissons|rendez-vous garanti|نضمن لك|موعد مضمون)/i;
    for (const l of locales) {
      expect(sharedCopy[l].disclaimer.length).toBeGreaterThan(40);
      for (const c of schengenCountries) {
        const t = countryCopy(c, l);
        expect(JSON.stringify(t), `${l} ${c.slug}`).not.toMatch(affirmative);
        expect(t.faq[0].a, `${l} ${c.slug} first answer says no`).toMatch(/^(No\.|Non\.|لا\.)/);
      }
    }
  });

  it("uses the right French article", () => {
    expect(countryCopy(findSchengenCountry("netherlands")!, "fr").faq[3].a).toContain("Oui si les Pays-Bas sont");
    expect(countryCopy(findSchengenCountry("spain")!, "fr").faq[3].a).toContain("Oui si l’Espagne est");
    expect(countryCopy(findSchengenCountry("portugal")!, "fr").intro).toContain("voyager au Portugal");
    expect(countryCopy(findSchengenCountry("netherlands")!, "en").intro).toContain("trip to the Netherlands");
  });
});
