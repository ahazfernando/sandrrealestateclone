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

/** Retired demo listing - exclude from catalogues and similar-property rows */
const EXCLUDED_PROPERTY_IDS = new Set(["collins-street-tower-level-24"]);

function withoutExcluded(properties: Property[]): Property[] {
  return properties.filter((p) => !EXCLUDED_PROPERTY_IDS.has(p.id));
}

export async function getListingsForVariant(variant: ListingVariant): Promise<Property[]> {
  const category = variantToCategory(variant);
  const fromDb = await fetchListingsByCategory(category);
  if (fromDb.length > 0) {
    return withoutExcluded(fromDb.map(listingToProperty));
  }
  return withoutExcluded(getStaticPropertiesForVariant(variant));
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  if (EXCLUDED_PROPERTY_IDS.has(id)) {
    return undefined;
  }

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
