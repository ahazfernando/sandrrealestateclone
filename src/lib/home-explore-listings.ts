import { getListingsForVariant } from "@/lib/get-property";
import { leasedProperties, soldProperties } from "@/lib/page-properties";
import { properties, type Property } from "@/lib/properties";
import { rentalProperties } from "@/lib/rental-properties";

export type ExploreTabId = "sell" | "sold" | "lease";

const LISTING_LIMIT = 6;

function normalizeType(type: string) {
  return type.trim().toLowerCase();
}

function isSoldType(type: string) {
  return normalizeType(type) === "sold";
}

function isLeaseType(type: string) {
  const t = normalizeType(type);
  return (
    t === "leased/rent" ||
    t === "lease or rent" ||
    t === "for lease" ||
    t === "leased" ||
    t === "rent"
  );
}

function isForSaleType(type: string) {
  return normalizeType(type) === "for sale";
}

function filterResidentialForTab(items: Property[], tab: ExploreTabId): Property[] {
  if (tab === "sold") {
    return items.filter((p) => isSoldType(p.type));
  }
  if (tab === "sell") {
    return items.filter((p) => !isSoldType(p.type) && !isLeaseType(p.type));
  }
  return [];
}

export async function getExploreTabProperties(): Promise<Record<ExploreTabId, Property[]>> {
  const [residential, rental] = await Promise.all([
    getListingsForVariant("residential"),
    getListingsForVariant("rental"),
  ]);

  const sellFromDb = filterResidentialForTab(residential, "sell").slice(0, LISTING_LIMIT);
  const soldFromDb = filterResidentialForTab(residential, "sold").slice(0, LISTING_LIMIT);
  const leaseFromDb = rental
    .filter((p) => isLeaseType(p.type) || isForSaleType(p.type) || !isSoldType(p.type))
    .slice(0, LISTING_LIMIT);

  return {
    sell: sellFromDb.length > 0 ? sellFromDb : properties.slice(0, LISTING_LIMIT),
    sold: soldFromDb.length > 0 ? soldFromDb : soldProperties,
    lease: leaseFromDb.length > 0 ? leaseFromDb : rentalProperties.slice(0, LISTING_LIMIT),
  };
}

export const EXPLORE_TAB_LINKS: Record<ExploreTabId, { label: string; href: string }> = {
  sell: { label: "Sell", href: "/for-sale" },
  sold: { label: "Sold", href: "/sold" },
  lease: { label: "Lease or Rent", href: "/for-lease" },
};
