import Image from "next/image";
import Link from "next/link";
import { Bath, Bed, Maximize } from "lucide-react";

import { formatRentPrice, formatSalePrice, type ListingVariant } from "@/lib/listing-filters";
import type { Property } from "@/lib/properties";

interface PropertyListingCardProps {
  property: Property;
  variant?: ListingVariant;
}

export function PropertyListingCard({
  property,
  variant = "residential",
}: PropertyListingCardProps) {
  const displayPrice =
    variant === "rental"
      ? formatRentPrice(property.priceValue)
      : formatSalePrice(property.priceValue);
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-white transition hover:border-foreground/20 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={property.img}
          alt={property.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized={typeof property.img === "string"}
        />
        <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {property.type}
        </span>
      </div>

      <div className="p-5">
        <p className="text-lg font-semibold text-foreground">{displayPrice}</p>
        <h3 className="mt-1 font-medium text-foreground transition-colors group-hover:text-primary">
          {property.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{property.location}</p>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          {variant === "commercial" ? (
            <span className="flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5" />
              {property.sqm.toLocaleString("en-AU")} m²
            </span>
          ) : (
            <>
              <span className="flex items-center gap-1">
                <Bed className="h-3.5 w-3.5" />
                {property.beds} beds
              </span>
              <span className="flex items-center gap-1">
                <Bath className="h-3.5 w-3.5" />
                {property.baths} baths
              </span>
              <span className="flex items-center gap-1">
                <Maximize className="h-3.5 w-3.5" />
                {property.sqm} m²
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
