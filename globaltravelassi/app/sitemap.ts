import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { locales } from "@/lib/i18n/config";
import { businessServiceSlugs } from "@/lib/services-content";
import { schengenSlugs } from "@/lib/schengen/countries";
import { evisaSlugs } from "@/lib/evisa/countries";

/** Public pages only. Customer and admin areas are excluded (see robots.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/schengen-visa",
    "/e-visa",
    "/privacy",
    "/terms",
    "/cookies",
    ...businessServiceSlugs.map((slug) => `/services/${slug}`),
    ...schengenSlugs.map((slug) => `/schengen-visa/${slug}`),
    ...evisaSlugs.map((slug) => `/e-visa/${slug}`),
  ];
  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${siteConfig.siteUrl}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1 : page === "/schengen-visa" || page === "/e-visa" ? 0.9 : page.startsWith("/services/") || page.startsWith("/schengen-visa/") || page.startsWith("/e-visa/") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteConfig.siteUrl}/${l}${page}`])),
      },
    })),
  );
}
