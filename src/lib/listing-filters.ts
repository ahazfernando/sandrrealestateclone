export const propertyTypes = ["House", "Villa"] as const;

export const commercialPropertyTypes = ["Office", "Retail", "Industrial"] as const;

export const rentalPropertyTypes = ["Apartment", "House", "Townhouse"] as const;

export const bedOptions = [2, 3, 4] as const;

export const priceRanges = [
  { label: "Under $2M", min: 0, max: 2_000_000 },
  { label: "$2M – $3M", min: 2_000_000, max: 3_000_000 },
  { label: "$3M – $4M", min: 3_000_000, max: 4_000_000 },
  { label: "Over $4M", min: 4_000_000, max: Infinity },
] as const;

export const commercialPriceRanges = [
  { label: "Under $1M", min: 0, max: 1_000_000 },
  { label: "$1M – $3M", min: 1_000_000, max: 3_000_000 },
  { label: "$3M – $5M", min: 3_000_000, max: 5_000_000 },
  { label: "Over $5M", min: 5_000_000, max: Infinity },
] as const;

export const rentalPriceRanges = [
  { label: "Under $600/wk", min: 0, max: 600 },
  { label: "$600 – $900/wk", min: 600, max: 900 },
  { label: "$900 – $1,200/wk", min: 900, max: 1_200 },
  { label: "Over $1,200/wk", min: 1_200, max: Infinity },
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
  priceSectionTitle: "Price",
};

export const commercialFilterConfig: ListingFilterConfig = {
  propertyTypes: commercialPropertyTypes,
  priceRanges: commercialPriceRanges,
  showBedrooms: false,
  priceSectionTitle: "Price",
};

export const rentalFilterConfig: ListingFilterConfig = {
  propertyTypes: rentalPropertyTypes,
  priceRanges: rentalPriceRanges,
  bedOptions,
  showBedrooms: true,
  priceSectionTitle: "Weekly Rent",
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

export function formatRentPrice(value: number): string {
  return `$${value.toLocaleString("en-AU")}/wk`;
}

export function formatSalePrice(value: number): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return millions % 1 === 0
      ? `$${millions.toFixed(0)}M`
      : `$${millions.toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(value);
}
