import type { StaticImageData } from "next/image";

import houseCoastal from "@/assets/house-coastal.jpg";
import houseModern from "@/assets/house-modern.jpg";
import houseCliffside from "@/assets/house-cliffside.jpg";
import houseSunrise from "@/assets/house-sunrise.jpg";
import houseArchitectural from "@/assets/house-architectural.jpg";
import projectTropical from "@/assets/project-tropical.jpg";
import houseSunset from "@/assets/house-sunset.jpg";
import projectDusk from "@/assets/project-dusk.jpg";
import personalResidence1 from "@/personalresidence/6181ff8342d912a3ef2e960d931d32cd.webp";
import personalResidence2 from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";
import personalResidence3 from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import personalResidence4 from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";

export type PropertyImage = StaticImageData | string;

export type Property = {
  id: string;
  img: PropertyImage;
  gallery: PropertyImage[];
  title: string;
  price: string;
  /** Numeric sale price in AUD for filtering and sorting on the For Sale page */
  priceValue: number;
  location: string;
  address: string;
  /** Australian state or territory code, e.g. VIC, NSW */
  state: string;
  /** City or suburb slug for location filters */
  city: string;
  beds: number;
  baths: number;
  parking: number;
  garage: number;
  sqm: number;
  /** Total land area in square metres */
  landSqm?: number;
  type: string;
  features: string[];
  /** Full description for detail page */
  description?: string;
  listingCategory?: import("@/types/listing").ListingCategory;
  isRental?: boolean;
  areaSafetyScore?: number;
  checkInDisplay?: string;
  checkOutDisplay?: string;
  maxGuests?: number;
  cancellationNonRefundable?: string;
  cancellationRefundable?: string;
  cancellationRefundableNote?: string;
  bookingUrgencyMessage?: string;
  locationTagline?: string;
};

export const properties: Property[] = [
  {
    id: "modern-luxury-house-with-pool",
    img: houseModern,
    gallery: [houseModern, houseSunset, projectDusk],
    title: "Modern Luxury House with Pool",
    price: "$2,400",
    priceValue: 2_850_000,
    location: "42 Beach Rd, Mosman NSW 2088",
    address: "42 BEACH RD, MOSMAN, NSW 2088",
    state: "NSW",
    city: "mosman",
    beds: 3,
    baths: 2,
    parking: 2,
    garage: 2,
    sqm: 320,
    type: "House",
    features: ["House", "3 bed", "2 bath", "2 Parking Spaces", "2 Garage", "Pool"],
  },
  {
    id: "modern-luxurious-house",
    img: houseArchitectural,
    gallery: [houseArchitectural, houseModern, houseCoastal],
    title: "Modern Luxurious House",
    price: "$2,400",
    priceValue: 1_950_000,
    location: "18 St Kilda Rd, Melbourne VIC 3004",
    address: "18 ST KILDA RD, MELBOURNE, VIC 3004",
    state: "VIC",
    city: "melbourne",
    beds: 3,
    baths: 2,
    parking: 1,
    garage: 1,
    sqm: 280,
    type: "House",
    features: ["House", "3 bed", "2 bath", "1 Parking Space", "1 Garage", "City views"],
  },
  {
    id: "luxurious-modern-cliffside-house",
    img: houseCliffside,
    gallery: [houseCliffside, houseSunrise, houseSunset],
    title: "Luxurious Modern Cliffside House",
    price: "$2,400",
    priceValue: 4_200_000,
    location: "7 Marine Pde, Byron Bay NSW 2481",
    address: "7 MARINE PDE, BYRON BAY, NSW 2481",
    state: "NSW",
    city: "byron-bay",
    beds: 4,
    baths: 3,
    parking: 2,
    garage: 2,
    sqm: 410,
    type: "House",
    features: ["House", "4 bed", "3 bath", "2 Parking Spaces", "2 Garage", "Ocean views"],
  },
  {
    id: "luxurious-house-at-sunrise-sunset",
    img: personalResidence1,
    gallery: [personalResidence1, personalResidence2, personalResidence3, personalResidence4],
    title: "Luxurious House at Sunrise/Sunset",
    price: "$2,400",
    priceValue: 3_650_000,
    location: "156 Hedges Ave, Mermaid Beach QLD 4218",
    address: "156 HEDGES AVE, MERMAID BEACH, QLD 4218",
    state: "QLD",
    city: "mermaid-beach",
    beds: 4,
    baths: 2,
    parking: 2,
    garage: 2,
    sqm: 380,
    type: "Villa",
    features: ["Villa", "4 bed", "2 bath", "2 Parking Spaces", "2 Garage", "Beach access"],
  },
  {
    id: "modern-luxury-house-pool-cottesloe",
    img: projectTropical,
    gallery: [projectTropical, houseModern, houseCoastal],
    title: "Modern Luxury House with Pool",
    price: "$2,400",
    priceValue: 2_100_000,
    location: "22 Marine Pde, Cottesloe WA 6011",
    address: "22 MARINE PDE, COTTESLOE, WA 6011",
    state: "WA",
    city: "cottesloe",
    beds: 3,
    baths: 2,
    parking: 2,
    garage: 1,
    sqm: 295,
    type: "House",
    features: ["House", "3 bed", "2 bath", "2 Parking Spaces", "1 Garage", "Pool"],
  },
  {
    id: "modern-architectural-house",
    img: houseCoastal,
    gallery: [houseCoastal, houseArchitectural, houseSunrise],
    title: "Modern Architectural House",
    price: "$2,400",
    priceValue: 1_680_000,
    location: "89 Kangaroo Point Blvd, Brisbane QLD 4169",
    address: "89 KANGAROO POINT BLVD, BRISBANE, QLD 4169",
    state: "QLD",
    city: "brisbane",
    beds: 3,
    baths: 2,
    parking: 2,
    garage: 2,
    sqm: 340,
    type: "House",
    features: ["House", "3 bed", "2 bath", "2 Parking Spaces", "2 Garage", "River views"],
  },
];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function getSimilarProperties(id: string, limit = 2): Property[] {
  return properties.filter((p) => p.id !== id).slice(0, limit);
}

function imageKey(img: PropertyImage): string {
  return typeof img === "string" ? img : img.src;
}

export function getPropertyGalleryImages(property: Property, count = 5): PropertyImage[] {
  const seen = new Set<string>();
  const images: PropertyImage[] = [];

  for (const img of [property.img, ...property.gallery]) {
    const key = imageKey(img);
    if (!seen.has(key)) {
      seen.add(key);
      images.push(img);
    }
  }

  while (images.length < count) {
    images.push(images[images.length - 1] ?? property.img);
  }

  return images.slice(0, count);
}
