import Link from "next/link";
import type { ServiceRow } from "@/lib/domain";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { applyHref, serviceDescription, servicePrice, serviceTitle } from "@/lib/catalog";
import { Badge } from "@/components/ui";

export function ServiceCard({ service, dict, locale, source }: { service: ServiceRow; dict: Dict; locale: Locale; source?: string | null }) {
  const price = servicePrice(service, dict, locale);
  const hasPrice = service.price !== null && service.price !== "";
  return (
    <article className="group flex h-full overflow-hidden rounded-2xl border-[1.5px] border-navy-800 bg-paper-50 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy-900/10">
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <Badge tone="gold">{dict.categories[service.category]}</Badge>
        <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900">
          <Link href={`/${locale}/services/${service.slug}`} className="hover:text-stamp-500">{serviceTitle(service, locale)}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-600">{serviceDescription(service, locale)}</p>
        <Link href={applyHref(locale, { service: service.slug, source })} className="mt-4 text-sm font-semibold text-stamp-500 hover:text-stamp-600">
          {dict.services.cta} →
        </Link>
      </div>
      <div className="ticket-stub flex w-28 shrink-0 flex-col items-center justify-center px-2 text-center sm:w-32">
        {hasPrice && <span className="text-[11px] text-navy-500">{dict.services.priceFrom}</span>}
        <p className={hasPrice ? "text-base font-bold leading-tight text-navy-900" : "text-xs text-navy-500"}>{price}</p>
      </div>
    </article>
  );
}
