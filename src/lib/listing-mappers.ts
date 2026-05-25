import type { StaticImageData } from "next/image";

import { formatRentPrice, formatSalePrice } from "@/lib/listing-filters";
import { isRentalCategory } from "@/lib/listing-category";
import type { Property } from "@/lib/properties";
import type { ListingFormValues, ListingRecord } from "@/types/listing";

export function slugifyListing(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function emptyListingForm(category: ListingRecord["category"]): ListingFormValues {
  const isRental = isRentalCategory(category);
  return {
    title: "",
    slug: "",
    type: isRental ? "Leased/Rent" : "For Sale",
    location: "",
    address: "",
    state: "VIC",
    city: "",
    beds: isRental ? 2 : 3,
    baths: isRental ? 1 : 2,
    parking: 1,
    garage: 1,
    sqm: 120,
    landSqm: 0,
    features: "",
    description: "",
    imageUrls: [],
    priceValue: isRental ? 2400 : 1_500_000,
    priceDisplay: isRental ? "$2,400/wk AUD" : "$1.5M AUD",
    areaSafetyScore: 4,
    status: "published",
    checkInDisplay: "11/09/2023",
    checkOutDisplay: "20/09/2023",
    maxGuests: 3,
    cancellationNonRefundable: "",
    cancellationRefundable: "",
    cancellationRefundableNote:
      "Free cancellation before your visit date; after that, the reservation is non-refundable.",
    bookingUrgencyMessage:
      "Only 6 hours left to book. The host will stop accepting bookings for your dates soon.",
    locationTagline: "Great location",
  };
}

export function listingToFormValues(listing: ListingRecord): ListingFormValues {
  return {
    title: listing.title,
    slug: listing.slug,
    type: listing.type,
    location: listing.location,
    address: listing.address,
    state: listing.state,
    city: listing.city,
    beds: listing.beds,
    baths: listing.baths,
    parking: listing.parking,
    garage: listing.garage,
    sqm: listing.sqm,
    landSqm: listing.landSqm,
    features: listing.features.join(", "),
    description: listing.description,
    imageUrls: [...listing.imageUrls],
    priceValue: listing.priceValue,
    priceDisplay: listing.priceDisplay,
    areaSafetyScore: listing.areaSafetyScore,
    status: listing.status,
    checkInDisplay: listing.checkInDisplay ?? "",
    checkOutDisplay: listing.checkOutDisplay ?? "",
    maxGuests: listing.maxGuests ?? 3,
    cancellationNonRefundable: listing.cancellationNonRefundable ?? "",
    cancellationRefundable: listing.cancellationRefundable ?? "",
    cancellationRefundableNote: listing.cancellationRefundableNote ?? "",
    bookingUrgencyMessage: listing.bookingUrgencyMessage ?? "",
    locationTagline: listing.locationTagline ?? "Great location",
  };
}

export function parseFeaturesInput(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function defaultPriceDisplay(
  category: ListingRecord["category"],
  priceValue: number,
): string {
  return isRentalCategory(category) ? formatRentPrice(priceValue) : formatSalePrice(priceValue);
}

export function listingToProperty(listing: ListingRecord): Property {
  const hero = listing.imageUrls[0] ?? "/blogs/default.webp";
  const gallery = listing.imageUrls.length > 1 ? listing.imageUrls.slice(1) : [hero];
  const isRental = isRentalCategory(listing.category);

  return {
    id: listing.slug || listing.id,
    img: hero,
    gallery,
    title: listing.title,
    price: listing.priceDisplay,
    priceValue: listing.priceValue,
    location: listing.location,
    address: listing.address,
    state: listing.state,
    city: listing.city,
    beds: listing.beds,
    baths: listing.baths,
    parking: listing.parking,
    garage: listing.garage,
    sqm: listing.sqm,
    landSqm: listing.landSqm,
    type: listing.type,
    features: listing.features.length ? listing.features : [listing.type],
    description: listing.description,
    listingCategory: listing.category,
    isRental,
    areaSafetyScore: listing.areaSafetyScore,
    checkInDisplay: listing.checkInDisplay,
    checkOutDisplay: listing.checkOutDisplay,
    maxGuests: listing.maxGuests,
    cancellationNonRefundable: listing.cancellationNonRefundable,
    cancellationRefundable: listing.cancellationRefundable,
    cancellationRefundableNote: listing.cancellationRefundableNote,
    bookingUrgencyMessage: listing.bookingUrgencyMessage,
    locationTagline: listing.locationTagline,
  };
}

export function isRemotePropertyImage(img: StaticImageData | string): img is string {
  return typeof img === "string";
}

export function getPropertyImageSrc(img: StaticImageData | string): string {
  return isRemotePropertyImage(img) ? img : img.src;
}
