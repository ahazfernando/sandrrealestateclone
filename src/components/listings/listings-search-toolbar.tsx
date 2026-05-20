"use client";

import { Grid3X3, LayoutGrid, Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sortOptions } from "@/lib/listing-filters";
import { cn } from "@/lib/utils";

interface ListingsSearchToolbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  gridCols: 2 | 3;
  setGridCols: (cols: 2 | 3) => void;
  totalProducts: number;
  showMobileFilters: boolean;
  setShowMobileFilters: (show: boolean) => void;
}

export function ListingsSearchToolbar({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  gridCols,
  setGridCols,
  totalProducts,
  showMobileFilters,
  setShowMobileFilters,
}: ListingsSearchToolbarProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="mb-8 flex flex-col gap-4">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-80">
          <Search
            className={cn(
              "absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 transition-colors",
              isSearchFocused ? "text-foreground" : "text-muted-foreground",
            )}
          />
          <input
            type="text"
            placeholder="Search by address or suburb..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className={cn(
              "w-full rounded-full border bg-card py-3 pr-10 pl-11 text-sm transition-all duration-300",
              isSearchFocused
                ? "border-foreground/30 ring-2 ring-foreground/10"
                : "border-border hover:border-muted-foreground/30",
            )}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{totalProducts}</span> properties
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-sm font-medium lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>

        <div className="ml-auto flex items-center gap-3">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-44 rounded-full border-border bg-card">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="hidden items-center gap-1 rounded-full border border-border bg-muted/50 p-1 lg:flex">
            <button
              type="button"
              onClick={() => setGridCols(2)}
              className={cn(
                "rounded-full p-2 transition-colors",
                gridCols === 2 ? "bg-white shadow-sm" : "hover:bg-white/60",
              )}
              aria-label="2 column grid"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setGridCols(3)}
              className={cn(
                "rounded-full p-2 transition-colors",
                gridCols === 3 ? "bg-white shadow-sm" : "hover:bg-white/60",
              )}
              aria-label="3 column grid"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
