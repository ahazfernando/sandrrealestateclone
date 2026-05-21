import { commercialProperties } from "@/lib/commercial-properties";
import { properties, type Property } from "@/lib/properties";
import { rentalProperties } from "@/lib/rental-properties";

export function getPropertyById(id: string): Property | undefined {
  return (
    properties.find((p) => p.id === id) ??
    commercialProperties.find((p) => p.id === id) ??
    rentalProperties.find((p) => p.id === id)
  );
}

export function getAllListingProperties(): Property[] {
  return [...properties, ...commercialProperties, ...rentalProperties];
}
