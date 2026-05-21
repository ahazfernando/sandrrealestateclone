"use client";

import { ChevronDown, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ALL_LOCATIONS_VALUE,
  australianStates,
  getCitiesForState,
} from "@/lib/australian-locations";
import type { ListingFilterConfig } from "@/lib/listing-filters";
import { residentialFilterConfig } from "@/lib/listing-filters";
import { cn } from "@/lib/utils";

interface ListingsFilterSidebarProps {
  selectedTypes: string[];
  setSelectedTypes: (types: string[]) => void;
  selectedBeds: number[];
  setSelectedBeds: (beds: number[]) => void;
  selectedPriceRange: number | null;
  setSelectedPriceRange: (range: number | null) => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  onClearAll: () => void;
  activeFiltersCount: number;
  hideTitle?: boolean;
  filterConfig?: ListingFilterConfig;
}

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-5 border-b border-border/50 pb-5">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mb-3 flex w-full items-center justify-between text-left"
      >
        <span className="text-sm font-semibold uppercase tracking-wide text-foreground">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-200",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export function ListingsFilterSidebar({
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
  onClearAll,
  activeFiltersCount,
  hideTitle = false,
  filterConfig = residentialFilterConfig,
}: ListingsFilterSidebarProps) {
  const {
    propertyTypes,
    priceRanges,
    bedOptions,
    showBedrooms = true,
    priceSectionTitle = "Price",
  } = filterConfig;

  const cityOptions = useMemo(() => getCitiesForState(selectedState), [selectedState]);

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    setSelectedCity(ALL_LOCATIONS_VALUE);
  };
  const toggleType = (type: string) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const toggleBeds = (beds: number) => {
    if (selectedBeds.includes(beds)) {
      setSelectedBeds(selectedBeds.filter((b) => b !== beds));
    } else {
      setSelectedBeds([...selectedBeds, beds]);
    }
  };

  return (
    <aside className="w-full shrink-0 lg:w-72">
      <div className="lg:sticky lg:top-32">
        {!hideTitle && (
          <div className="mb-6 flex h-11 items-center justify-between">
            <h3 className="font-serif-display text-xl text-foreground">Filters</h3>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                Clear all ({activeFiltersCount})
              </button>
            )}
          </div>
        )}

        <FilterSection title="Location">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="filter-state" className="text-xs text-muted-foreground">
                State
              </Label>
              <Select value={selectedState} onValueChange={handleStateChange}>
                <SelectTrigger id="filter-state" className="h-10 w-full rounded-lg bg-background">
                  <SelectValue placeholder="All states" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_LOCATIONS_VALUE}>All states</SelectItem>
                  {australianStates.map((state) => (
                    <SelectItem key={state.code} value={state.code}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter-city" className="text-xs text-muted-foreground">
                City
              </Label>
              <Select
                value={selectedCity}
                onValueChange={setSelectedCity}
                disabled={selectedState === ALL_LOCATIONS_VALUE}
              >
                <SelectTrigger
                  id="filter-city"
                  className="h-10 w-full rounded-lg bg-background disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <SelectValue
                    placeholder={
                      selectedState === ALL_LOCATIONS_VALUE ? "Select a state first" : "All cities"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_LOCATIONS_VALUE}>All cities</SelectItem>
                  {cityOptions.map((city) => (
                    <SelectItem key={city.value} value={city.value}>
                      {city.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Property Type">
          <div className="space-y-3">
            {propertyTypes.map((type) => (
              <label key={type} className="group flex cursor-pointer items-center gap-3">
                <Checkbox
                  checked={selectedTypes.includes(type)}
                  onCheckedChange={() => toggleType(type)}
                />
                <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {showBedrooms && bedOptions && (
          <FilterSection title="Bedrooms">
            <div className="space-y-3">
              {bedOptions.map((beds) => (
                <label key={beds} className="group flex cursor-pointer items-center gap-3">
                  <Checkbox
                    checked={selectedBeds.includes(beds)}
                    onCheckedChange={() => toggleBeds(beds)}
                  />
                  <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                    {beds}+ beds
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        <FilterSection title={priceSectionTitle}>
          <div className="space-y-2">
            {priceRanges.map((range, idx) => (
              <button
                key={range.label}
                type="button"
                onClick={() => setSelectedPriceRange(selectedPriceRange === idx ? null : idx)}
                className={cn(
                  "w-full rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  selectedPriceRange === idx
                    ? "bg-primary font-medium text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </FilterSection>
      </div>
    </aside>
  );
}
