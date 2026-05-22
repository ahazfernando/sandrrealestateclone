import {
  formatAudRentRangeLabel,
  formatAudRentWeekly,
  formatAudSalePrice,
  formatAudSaleRangeLabel,
} from "@/lib/currency";

export const propertyTypes = ["House", "Villa"] as const;

export const commercialPropertyTypes = ["Office", "Retail", "Industrial"] as const;

export const rentalPropertyTypes = ["Apartment", "House", "Townhouse"] as const;

export const bedOptions = [2, 3, 4] as const;

export const priceRanges = [
  { label: formatAudSaleRangeLabel(0, 2_000_000), min: 0, max: 2_000_000 },
  { label: formatAudSaleRangeLabel(2_000_000, 3_000_000), min: 2_000_000, max: 3_000_000 },
  { label: formatAudSaleRangeLabel(3_000_000, 4_000_000), min: 3_000_000, max: 4_000_000 },
  { label: formatAudSaleRangeLabel(4_000_000, Infinity), min: 4_000_000, max: Infinity },
] as const;

export const commercialPriceRanges = [
  { label: formatAudSaleRangeLabel(0, 1_000_000), min: 0, max: 1_000_000 },
  { label: formatAudSaleRangeLabel(1_000_000, 3_000_000), min: 1_000_000, max: 3_000_000 },
  { label: formatAudSaleRangeLabel(3_000_000, 5_000_000), min: 3_000_000, max: 5_000_000 },
  { label: formatAudSaleRangeLabel(5_000_000, Infinity), min: 5_000_000, max: Infinity },
] as const;

export const rentalPriceRanges = [
  { label: formatAudRentRangeLabel(0, 600), min: 0, max: 600 },
  { label: formatAudRentRangeLabel(600, 900), min: 600, max: 900 },
  { label: formatAudRentRangeLabel(900, 1_200), min: 900, max: 1_200 },
  { label: formatAudRentRangeLabel(1_200, Infinity), min: 1_200, max: Infinity },
] as const;

export type ListingFilterConfig = {
  propertyTypes: readonly string[];
  priceRanges: readonly { label: string; min: number; max: number }[];
  bedOptions?: readonly number[];
  showBedrooms?: boolean;
  priceSectionTitle?: string;
};

export const residentialFilterConfig: ListingFilterConfig = {
  propertyTypes,
  priceRanges,
  bedOptions,
  showBedrooms: true,
  priceSectionTitle: "Price (AUD)",
};

export const commercialFilterConfig: ListingFilterConfig = {
  propertyTypes: commercialPropertyTypes,
  priceRanges: commercialPriceRanges,
  showBedrooms: false,
  priceSectionTitle: "Price (AUD)",
};

export const rentalFilterConfig: ListingFilterConfig = {
  propertyTypes: rentalPropertyTypes,
  priceRanges: rentalPriceRanges,
  bedOptions,
  showBedrooms: true,
  priceSectionTitle: "Weekly rent (AUD)",
};

export type ListingVariant = "residential" | "commercial" | "rental";

export const listingFilterConfigs: Record<ListingVariant, ListingFilterConfig> = {
  residential: residentialFilterConfig,
  commercial: commercialFilterConfig,
  rental: rentalFilterConfig,
};

export const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Bedrooms", value: "beds-desc" },
  { label: "Largest", value: "sqm-desc" },
] as const;

/** @deprecated Use formatAudRentWeekly from @/lib/currency */
export function formatRentPrice(value: number): string {
  return formatAudRentWeekly(value);
}

/** @deprecated Use formatAudSalePrice from @/lib/currency */
export function formatSalePrice(value: number): string {
  return formatAudSalePrice(value);
}

export { formatAudAmount, formatAudRentWeekly, formatAudSalePrice } from "@/lib/currency";
