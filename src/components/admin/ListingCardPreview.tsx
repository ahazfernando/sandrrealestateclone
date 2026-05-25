"use client";

import Image from "next/image";
import { Bath, Bed, Maximize } from "lucide-react";

import { categoryToVariant, isRentalCategory } from "@/lib/listing-category";
import { defaultPriceDisplay, parseFeaturesInput } from "@/lib/listing-mappers";
import { formatRentPrice, formatSalePrice } from "@/lib/listing-filters";
import type { ListingCategory } from "@/types/listing";
import type { ListingFormValues } from "@/types/listing";
import type { Property } from "@/lib/properties";

const PLACEHOLDER_IMAGE = "/blogs/default.webp";

function formToPreviewProperty(category: ListingCategory, form: ListingFormValues): Property {
  const hero = form.imageUrls[0] ?? PLACEHOLDER_IMAGE;
  const variant = categoryToVariant(category);

  return {
    id: form.slug || "preview",
    img: hero,
    gallery: form.imageUrls.length ? form.imageUrls : [hero],
    title: form.title.trim() || "Property title",
    price: form.priceDisplay.trim() || defaultPriceDisplay(category, form.priceValue),
    priceValue: form.priceValue,
    location: form.location.trim() || "Suburb, State",
    address: form.address.trim() || "ADDRESS LINE",
    state: form.state,
    city: form.city,
    beds: form.beds,
    baths: form.baths,
    parking: form.parking,
    garage: form.garage,
    sqm: form.sqm,
    type: form.type.trim() || "For Sale",
    features: parseFeaturesInput(form.features),
    listingCategory: category,
    isRental: isRentalCategory(category),
  };
}

type ListingCardPreviewProps = {
  category: ListingCategory;
  form: ListingFormValues;
};

export function ListingCardPreview({ category, form }: ListingCardPreviewProps) {
  const variant = categoryToVariant(category);
  const property = formToPreviewProperty(category, form);
  const displayPrice =
    variant === "rental"
      ? formatRentPrice(property.priceValue)
      : formatSalePrice(property.priceValue);
  const hasHero = form.imageUrls.length > 0;

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Catalogue preview
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          How this listing appears on the {variant === "rental" ? "For Lease" : "For Sale"} grid
        </p>
      </div>

      <div
        aria-hidden
        className="pointer-events-none overflow-hidden rounded-2xl border border-border bg-white shadow-md"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={property.img}
            alt=""
            fill
            className={`object-cover ${hasHero ? "" : "opacity-40"}`}
            sizes="320px"
            unoptimized={typeof property.img === "string"}
          />
          {!hasHero ? (
            <div className="absolute inset-0 flex items-center justify-center bg-muted/80 text-xs font-medium text-muted-foreground">
              Upload a hero image
            </div>
          ) : null}
          <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            {property.type}
          </span>
        </div>

        <div className="p-5">
          <p className="text-lg font-semibold text-foreground">{displayPrice}</p>
          <h3 className="mt-1 font-medium text-foreground">{property.title}</h3>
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
      </div>

      {form.slug ? (
        <p className="text-center text-[11px] text-muted-foreground">
          Detail page: <span className="font-mono">/properties/{form.slug}</span>
        </p>
      ) : null}
    </div>
  );
}
