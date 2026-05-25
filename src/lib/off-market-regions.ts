import colomboPortCity from "@/home/ColomboPortCity.jpeg";
import melbourneHero from "@/home/generate_me_this_image_2K_202605222145.jpeg";
import { offMarketProperties } from "@/lib/page-properties";
import { properties, type Property, type PropertyImage } from "@/lib/properties";

export type OffMarketRegionId = "melbourne" | "sri-lanka" | "sydney" | "brisbane";

export type OffMarketRegion = {
  id: OffMarketRegionId;
  label: string;
  tagline: string;
  overview: string;
  heroImage: PropertyImage;
};

export const OFF_MARKET_AUSTRALIA_INTRO =
  "S&R Estate Agents runs off-market campaigns with the same due diligence as on-market sales: clear pricing guidance, structured inspections, and transparent contracts — without sacrificing discretion.";

export const OFF_MARKET_REGIONS: OffMarketRegion[] = [
  {
    id: "melbourne",
    label: "Melbourne",
    tagline: "Victoria, Australia",
    overview:
      "Inner-east, Bayside, and CBD-fringe stock introduced to registered buyers before public launch. Ideal for family homes, townhouses, and prestige apartments.",
    heroImage: melbourneHero,
  },
  {
    id: "sri-lanka",
    label: "Sri Lanka",
    tagline: "Colombo & coastal corridors",
    overview:
      "Confidential introductions across Colombo 07, waterfront precincts, and established residential enclaves for local and overseas investors.",
    heroImage: colomboPortCity,
  },
  {
    id: "sydney",
    label: "Sydney",
    tagline: "New South Wales, Australia",
    overview:
      "Harbour-adjacent and north-shore opportunities shared with finance-ready buyers seeking discretion in competitive Sydney pockets.",
    heroImage: properties[1]?.img ?? melbourneHero,
  },
  {
    id: "brisbane",
    label: "Brisbane",
    tagline: "Queensland, Australia",
    overview:
      "River-city apartments and family homes in growth corridors, matched to buyer briefs before wider market release.",
    heroImage: properties[2]?.img ?? melbourneHero,
  },
];

function cloneProperty(base: Property, overrides: Partial<Property>): Property {
  return { ...base, ...overrides };
}

const sriLankaListings: Property[] = [
  cloneProperty(properties[0], {
    id: "off-market-colombo-heritage",
    title: "Colombo 7 Heritage Residence",
    location: "Colombo 07, Western Province",
    address: "ROSEMEAD PLACE, COLOMBO 07",
    state: "WP",
    city: "colombo",
    type: "For Sale",
    img: colomboPortCity,
    gallery: [colomboPortCity],
    priceValue: 1_850_000,
    price: "$1.85M",
  }),
  cloneProperty(properties[1], {
    id: "off-market-galle-coastal",
    title: "Galle Fort Coastal Villa",
    location: "Galle, Southern Province",
    address: "CHURCH STREET, GALLE FORT",
    state: "SP",
    city: "galle",
    type: "For Sale",
    img: colomboPortCity,
    gallery: [colomboPortCity],
    priceValue: 2_400_000,
    price: "$2.4M",
  }),
  cloneProperty(properties[2], {
    id: "off-market-mount-lavinia",
    title: "Mount Lavinia Oceanfront Estate",
    location: "Mount Lavinia, Western Province",
    address: "BEACH ROAD, MOUNT LAVINIA",
    state: "WP",
    city: "mount-lavinia",
    type: "For Sale",
    img: colomboPortCity,
    gallery: [colomboPortCity],
    priceValue: 3_200_000,
    price: "$3.2M",
  }),
];

const sydneyListings: Property[] = offMarketProperties.map((p) =>
  cloneProperty(p, {
    id: `off-market-sydney-${p.id}`,
    location: p.location.replace("Melbourne", "Sydney").replace("VIC", "NSW"),
    state: "NSW",
    city: "sydney",
  }),
);

const brisbaneListings: Property[] = offMarketProperties.map((p) =>
  cloneProperty(p, {
    id: `off-market-brisbane-${p.id}`,
    location: "New Farm, Brisbane QLD 4005",
    state: "QLD",
    city: "brisbane",
  }),
);

const REGION_PROPERTIES: Record<OffMarketRegionId, Property[]> = {
  melbourne: offMarketProperties,
  "sri-lanka": sriLankaListings,
  sydney: sydneyListings.slice(0, 3),
  brisbane: brisbaneListings.slice(0, 3),
};

export function getOffMarketPropertiesByRegion(regionId: OffMarketRegionId): Property[] {
  return REGION_PROPERTIES[regionId] ?? [];
}

export function getOffMarketRegion(id: OffMarketRegionId): OffMarketRegion | undefined {
  return OFF_MARKET_REGIONS.find((r) => r.id === id);
}
