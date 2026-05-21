"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";

import { ListingsFilterSidebar } from "@/components/listings/listings-filter-sidebar";
import {
  ListingsSearchField,
  ListingsSearchToolbar,
} from "@/components/listings/listings-search-toolbar";
import { PropertyListingCard } from "@/components/listings/property-listing-card";
import { commercialProperties } from "@/lib/commercial-properties";
import { ALL_LOCATIONS_VALUE } from "@/lib/australian-locations";
import { listingFilterConfigs, type ListingVariant } from "@/lib/listing-filters";
import type { Property } from "@/lib/properties";
import { properties } from "@/lib/properties";
import { rentalProperties } from "@/lib/rental-properties";
import { cn } from "@/lib/utils";

const listingsByVariant: Record<ListingVariant, Property[]> = {
  residential: properties,
  commercial: commercialProperties,
  rental: rentalProperties,
};

type PropertyListingsSectionProps = {
  variant: ListingVariant;
};

export function PropertyListingsSection({ variant }: PropertyListingsSectionProps) {
  const sourceProperties = listingsByVariant[variant];
  const filterConfig = listingFilterConfigs[variant];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedBeds, setSelectedBeds] = useState<number[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [selectedState, setSelectedState] = useState(ALL_LOCATIONS_VALUE);
  const [selectedCity, setSelectedCity] = useState(ALL_LOCATIONS_VALUE);
  const [sortBy, setSortBy] = useState("featured");
  const [gridCols, setGridCols] = useState<2 | 3>(3);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProperties = useMemo(() => {
    let result = [...sourceProperties];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query),
      );
    }

    if (selectedTypes.length > 0) {
      result = result.filter((p) => selectedTypes.includes(p.type));
    }

    if (selectedState !== ALL_LOCATIONS_VALUE) {
      result = result.filter((p) => p.state === selectedState);
    }

    if (selectedCity !== ALL_LOCATIONS_VALUE) {
      result = result.filter((p) => p.city === selectedCity);
    }

    if (filterConfig.showBedrooms && selectedBeds.length > 0) {
      result = result.filter((p) => selectedBeds.some((b) => p.beds >= b));
    }

    if (selectedPriceRange !== null) {
      const range = filterConfig.priceRanges[selectedPriceRange];
      result = result.filter((p) => p.priceValue >= range.min && p.priceValue <= range.max);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case "price-desc":
        result.sort((a, b) => b.priceValue - a.priceValue);
        break;
      case "beds-desc":
        result.sort((a, b) => b.beds - a.beds || b.sqm - a.sqm);
        break;
      case "sqm-desc":
        result.sort((a, b) => b.sqm - a.sqm);
        break;
      default:
        break;
    }

    return result;
  }, [
    sourceProperties,
    searchQuery,
    selectedTypes,
    selectedBeds,
    selectedPriceRange,
    selectedState,
    selectedCity,
    sortBy,
    filterConfig,
  ]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedTypes.length) count += selectedTypes.length;
    if (filterConfig.showBedrooms && selectedBeds.length) count += selectedBeds.length;
    if (selectedPriceRange !== null) count += 1;
    if (selectedState !== ALL_LOCATIONS_VALUE) count += 1;
    if (selectedCity !== ALL_LOCATIONS_VALUE) count += 1;
    return count;
  }, [
    selectedTypes,
    selectedBeds,
    selectedPriceRange,
    selectedState,
    selectedCity,
    filterConfig.showBedrooms,
  ]);

  const clearAllFilters = () => {
    setSelectedTypes([]);
    setSelectedBeds([]);
    setSelectedPriceRange(null);
    setSelectedState(ALL_LOCATIONS_VALUE);
    setSelectedCity(ALL_LOCATIONS_VALUE);
    setSearchQuery("");
  };

  const gridColsClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  };

  const filterSidebarProps = {
    selectedTypes,
    setSelectedTypes,
    selectedBeds,
    setSelectedBeds,
    selectedPriceRange,
    setSelectedPriceRange,
    selectedState,
    setSelectedState,
    selectedCity,
    setSelectedCity,
    onClearAll: clearAllFilters,
    activeFiltersCount,
    filterConfig,
  };

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10">
        <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-6">
          <div className="hidden h-11 items-center justify-between lg:flex">
            <h3 className="font-serif-display text-xl text-foreground">Filters</h3>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                Clear all ({activeFiltersCount})
              </button>
            )}
          </div>

          <div className="hidden h-11 items-center gap-4 lg:flex">
            <ListingsSearchField
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              className="min-w-0 flex-1"
            />
            <p className="shrink-0 text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">{filteredProperties.length}</span>{" "}
              properties
            </p>
          </div>

          <div className="hidden lg:block">
            <ListingsFilterSidebar {...filterSidebarProps} hideTitle />
          </div>

          {showMobileFilters && (
            <>
              <button
                type="button"
                aria-label="Close filters"
                className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
                onClick={() => setShowMobileFilters(false)}
              />
              <div className="fixed top-0 bottom-0 left-0 z-50 w-80 overflow-y-auto bg-white p-6 lg:hidden">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-serif-display text-xl">Filters</h3>
                  <button
                    type="button"
                    onClick={() => setShowMobileFilters(false)}
                    className="rounded-full p-2 transition-colors hover:bg-muted"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ListingsFilterSidebar {...filterSidebarProps} />
              </div>
            </>
          )}

          <div className="min-w-0 lg:col-start-2">
            <div className="lg:hidden">
              <ListingsSearchToolbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                gridCols={gridCols}
                setGridCols={setGridCols}
                totalProducts={filteredProperties.length}
                showMobileFilters={showMobileFilters}
                setShowMobileFilters={setShowMobileFilters}
              />
            </div>
            <div className="hidden lg:block">
              <ListingsSearchToolbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                gridCols={gridCols}
                setGridCols={setGridCols}
                totalProducts={filteredProperties.length}
                showMobileFilters={showMobileFilters}
                setShowMobileFilters={setShowMobileFilters}
                showSearchRow={false}
              />
            </div>

            {filteredProperties.length > 0 ? (
              <div className={cn("grid gap-6", gridColsClass[gridCols])}>
                {filteredProperties.map((property) => (
                  <PropertyListingCard key={property.id} property={property} variant={variant} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                  <span className="text-4xl" aria-hidden>
                    🏠
                  </span>
                </div>
                <h3 className="font-display text-2xl text-foreground">No properties found</h3>
                <p className="mt-3 text-muted-foreground">
                  Try adjusting your filters or search terms
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
