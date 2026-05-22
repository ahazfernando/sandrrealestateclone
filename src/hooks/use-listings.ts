"use client";

import { useEffect, useState } from "react";

import { listingToProperty } from "@/lib/listing-mappers";
import { variantToCategory } from "@/lib/listing-category";
import type { ListingVariant } from "@/lib/listing-filters";
import { getStaticPropertiesForVariant } from "@/lib/get-property";
import { subscribeListingsByCategory } from "@/lib/listings";
import type { Property } from "@/lib/properties";

export function useListings(variant: ListingVariant) {
  const [properties, setProperties] = useState<Property[]>(getStaticPropertiesForVariant(variant));
  const [loading, setLoading] = useState(true);
  const [fromFirestore, setFromFirestore] = useState(false);

  useEffect(() => {
    const category = variantToCategory(variant);
    const unsubscribe = subscribeListingsByCategory(
      category,
      (listings) => {
        const published = listings.filter((l) => l.status === "published");
        if (published.length > 0) {
          setProperties(published.map(listingToProperty));
          setFromFirestore(true);
        } else {
          setProperties(getStaticPropertiesForVariant(variant));
          setFromFirestore(false);
        }
        setLoading(false);
      },
      () => {
        setProperties(getStaticPropertiesForVariant(variant));
        setFromFirestore(false);
        setLoading(false);
      },
      false,
    );
    return unsubscribe;
  }, [variant]);

  return { properties, loading, fromFirestore };
}
