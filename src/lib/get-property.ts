import { listingToProperty } from "@/lib/listing-mappers";
import { fetchListingBySlug, fetchListingsByCategory } from "@/lib/listings";
import { commercialProperties } from "@/lib/commercial-properties";
import { categoryToVariant, variantToCategory } from "@/lib/listing-category";
import type { ListingVariant } from "@/lib/listing-filters";
import { properties, type Property } from "@/lib/properties";
import { rentalProperties } from "@/lib/rental-properties";

const staticByVariant: Record<ListingVariant, Property[]> = {
  residential: properties,
  commercial: commercialProperties,
  rental: rentalProperties,
};

export async function getListingsForVariant(variant: ListingVariant): Promise<Property[]> {
  const category = variantToCategory(variant);
  const fromDb = await fetchListingsByCategory(category);
  if (fromDb.length > 0) {
    return fromDb.map(listingToProperty);
  }
  return getStaticPropertiesForVariant(variant);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  const fromDb = await fetchListingBySlug(id);
  if (fromDb) {
    return listingToProperty(fromDb);
  }

  const residential = properties.find((p) => p.id === id);
  if (residential) {
    return { ...residential, listingCategory: "residential-sale", isRental: false };
  }

  const commercial = commercialProperties.find((p) => p.id === id);
  if (commercial) {
    return { ...commercial, listingCategory: "commercial-sale", isRental: false };
  }

  const rental = rentalProperties.find((p) => p.id === id);
  if (rental) {
    return { ...rental, listingCategory: "rental-lease", isRental: true };
  }

  return undefined;
}

export async function getAllListingProperties(): Promise<Property[]> {
  const [residential, commercial, rental] = await Promise.all([
    getListingsForVariant("residential"),
    getListingsForVariant("commercial"),
    getListingsForVariant("rental"),
  ]);
  return [...residential, ...commercial, ...rental];
}

export function getStaticPropertiesForVariant(variant: ListingVariant): Property[] {
  const category = variantToCategory(variant);
  return staticByVariant[variant].map((p) => ({
    ...p,
    listingCategory: category,
    isRental: variant === "rental",
  }));
}
