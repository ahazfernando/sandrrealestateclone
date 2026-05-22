import { formatAudRentWeekly } from "@/lib/currency";
import { properties, type Property } from "@/lib/properties";

const rentalTypeMap: Record<string, "Apartment" | "House" | "Townhouse"> = {
  Villa: "Townhouse",
  House: "House",
};

const weeklyRentByIndex = [750, 920, 1450, 1100, 680, 850];

export const rentalProperties: Property[] = properties.map((property, index) => ({
  ...property,
  id: `rental-${property.id}`,
  type: rentalTypeMap[property.type] ?? "Apartment",
  priceValue: weeklyRentByIndex[index] ?? 800,
  price: formatAudRentWeekly(weeklyRentByIndex[index] ?? 800),
}));

export function getRentalPropertyById(id: string): Property | undefined {
  return rentalProperties.find((p) => p.id === id);
}
