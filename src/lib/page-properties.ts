import { properties, type Property } from "@/lib/properties";

function cloneProperty(base: Property, overrides: Partial<Property>): Property {
  return { ...base, ...overrides };
}

export const soldProperties = properties.slice(0, 3);
export const offMarketProperties: Property[] = [
  ...properties.slice(3, 6),
  cloneProperty(properties[1], {
    id: "off-market-melbourne-st-kilda",
    location: "18 St Kilda Rd, Melbourne VIC 3004",
    address: "18 ST KILDA RD, MELBOURNE, VIC 3004",
    state: "VIC",
    city: "melbourne",
  }),
];
export const leasedProperties = properties.slice(1, 4);
