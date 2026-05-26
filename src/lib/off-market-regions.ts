import houseCoastal from "@/assets/house-coastal.jpg";
import projectTropical from "@/assets/project-tropical.jpg";
import colomboPortCity from "@/home/ColomboPortCity.jpeg";
import sriLankaResidences from "@/home/Generate_me_this_image_so_202605252111.jpeg";
import sriLankaWaterfront from "@/home/Give_the_image_again_2K_202605182232.jpeg";
import melbourneHero from "@/home/generate_me_this_image_2K_202605222145.jpeg";
import personalResidence3 from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import { offMarketProperties } from "@/lib/page-properties";
import { properties, type Property, type PropertyImage } from "@/lib/properties";

export type OffMarketRegionId = "melbourne" | "sri-lanka" | "gold-coast" | "brisbane";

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
    id: "gold-coast",
    label: "Gold Coast",
    tagline: "Queensland, Australia",
    overview:
      "Coastal apartments and family homes from Broadbeach to Mermaid Beach, shared with finance-ready buyers seeking discretion in high-demand Gold Coast pockets.",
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
    type: "House",
    img: colomboPortCity,
    gallery: [colomboPortCity, sriLankaResidences],
    priceValue: 1_850_000,
    price: "$1.85M",
    beds: 4,
    baths: 3.5,
    parking: 2,
    garage: 1,
    sqm: 380,
    landSqm: 520,
    features: ["House", "Colombo 07", "4 bed", "Heritage precinct"],
    description:
      "Off-market terrace residence in Colombo 07 with period character, secure parking, and walkable access to diplomatic and retail corridors.",
  }),
  cloneProperty(properties[1], {
    id: "off-market-galle-coastal",
    title: "Galle Fort Coastal Villa",
    location: "Galle, Southern Province",
    address: "CHURCH STREET, GALLE FORT",
    state: "SP",
    city: "galle",
    type: "Villa",
    img: projectTropical,
    gallery: [projectTropical, houseCoastal],
    priceValue: 2_400_000,
    price: "$2.4M",
    beds: 3,
    baths: 2,
    parking: 1,
    garage: 0,
    sqm: 290,
    landSqm: 410,
    features: ["Villa", "Galle Fort", "Coastal", "3 bed"],
    description:
      "Discreet villa briefing within the Galle Fort UNESCO precinct — courtyard living, ocean glimpses, and strong short-stay investment appeal.",
  }),
  cloneProperty(properties[2], {
    id: "off-market-mount-lavinia",
    title: "Mount Lavinia Oceanfront Estate",
    location: "Mount Lavinia, Western Province",
    address: "BEACH ROAD, MOUNT LAVINIA",
    state: "WP",
    city: "mount-lavinia",
    type: "Estate",
    img: personalResidence3,
    gallery: [personalResidence3, sriLankaWaterfront, houseCoastal],
    priceValue: 3_200_000,
    price: "$3.2M",
    beds: 5,
    baths: 4,
    parking: 3,
    garage: 2,
    sqm: 520,
    landSqm: 890,
    features: ["Estate", "Oceanfront", "5 bed", "Pool terrace"],
    description:
      "Expansive off-market estate on Mount Lavinia’s beach road with dual living zones, entertainer’s terrace, and direct coastal frontage.",
  }),
];

const goldCoastListings: Property[] = offMarketProperties.map((p) =>
  cloneProperty(p, {
    id: `off-market-gold-coast-${p.id}`,
    location: p.location.replace("Melbourne", "Gold Coast").replace("VIC", "QLD"),
    state: "QLD",
    city: "gold-coast",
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
  "gold-coast": goldCoastListings.slice(0, 3),
  brisbane: brisbaneListings.slice(0, 3),
};

export function getOffMarketPropertiesByRegion(regionId: OffMarketRegionId): Property[] {
  return REGION_PROPERTIES[regionId] ?? [];
}

export function getOffMarketRegion(id: OffMarketRegionId): OffMarketRegion | undefined {
  return OFF_MARKET_REGIONS.find((r) => r.id === id);
}
