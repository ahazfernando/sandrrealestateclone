import type { ListingCategory } from "@/types/listing";
import type { ListingVariant } from "@/lib/listing-filters";

export const LISTING_CATEGORY_LABELS: Record<ListingCategory, string> = {
  "residential-sale": "Residential Properties For Sale",
  "commercial-sale": "Commercial - For Sale",
  "rental-lease": "Rental - For Lease",
};

export const LISTING_CATEGORY_PUBLIC_PATH: Record<ListingCategory, string> = {
  "residential-sale": "/for-sale",
  "commercial-sale": "/commercial/for-sale",
  "rental-lease": "/for-lease",
};

export function variantToCategory(variant: ListingVariant): ListingCategory {
  const map: Record<ListingVariant, ListingCategory> = {
    residential: "residential-sale",
    commercial: "commercial-sale",
    rental: "rental-lease",
  };
  return map[variant];
}

export function categoryToVariant(category: ListingCategory): ListingVariant {
  const map: Record<ListingCategory, ListingVariant> = {
    "residential-sale": "residential",
    "commercial-sale": "commercial",
    "rental-lease": "rental",
  };
  return map[category];
}

export function isRentalCategory(category: ListingCategory): boolean {
  return category === "rental-lease";
}
