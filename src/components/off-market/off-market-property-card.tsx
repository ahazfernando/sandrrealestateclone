import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, Bed, Lock, Maximize } from "lucide-react";

import { formatSalePrice } from "@/lib/listing-filters";
import type { Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

type OffMarketPropertyCardProps = {
  property: Property;
  featured?: boolean;
};

export function OffMarketPropertyCard({ property, featured = false }: OffMarketPropertyCardProps) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-white/25 hover:bg-white/[0.06]",
        featured && "lg:col-span-2 lg:row-span-2",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-black/40",
          featured ? "aspect-[16/11] lg:aspect-auto lg:min-h-[420px]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={property.img}
          alt={property.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 66vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#070A0D]">
            <Lock className="h-3 w-3" strokeWidth={2} />
            Off Market
          </span>
          <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
            {property.type}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "p-5 text-white sm:p-6",
          featured && "lg:absolute lg:bottom-0 lg:left-0 lg:right-0",
        )}
      >
        <p className="text-lg font-semibold sm:text-xl">
          {formatSalePrice(property.priceValue)}
          <span className="ml-2 text-xs font-normal uppercase tracking-[0.14em] text-white/50">
            Guide
          </span>
        </p>
        <h3
          className={cn(
            "mt-1 font-medium text-white/95 transition group-hover:text-white",
            featured ? "text-xl sm:text-2xl" : "text-base",
          )}
        >
          {property.title}
        </h3>
        <p className="mt-1 text-sm text-white/60">{property.location}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-4 text-xs text-white/55">
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" />
              {property.beds}
            </span>
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" />
              {property.baths}
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5" />
              {property.sqm} m²
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-white/80 transition group-hover:text-white">
            Request briefing
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
