export const propertyTypes = ["House", "Villa"] as const;

export const bedOptions = [2, 3, 4] as const;

export const priceRanges = [
  { label: "Under $2M", min: 0, max: 2_000_000 },
  { label: "$2M – $3M", min: 2_000_000, max: 3_000_000 },
  { label: "$3M – $4M", min: 3_000_000, max: 4_000_000 },
  { label: "Over $4M", min: 4_000_000, max: Infinity },
] as const;

export const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Bedrooms", value: "beds-desc" },
  { label: "Largest", value: "sqm-desc" },
] as const;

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
