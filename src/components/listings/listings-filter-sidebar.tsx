"use client";

import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { bedOptions, priceRanges, propertyTypes } from "@/lib/listing-filters";
import { cn } from "@/lib/utils";

interface ListingsFilterSidebarProps {
  selectedTypes: string[];
  setSelectedTypes: (types: string[]) => void;
  selectedBeds: number[];
  setSelectedBeds: (beds: number[]) => void;
  selectedPriceRange: number | null;
  setSelectedPriceRange: (range: number | null) => void;
  onClearAll: () => void;
  activeFiltersCount: number;
  hideTitle?: boolean;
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
  onClearAll,
  activeFiltersCount,
  hideTitle = false,
}: ListingsFilterSidebarProps) {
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

        <FilterSection title="Price">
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
