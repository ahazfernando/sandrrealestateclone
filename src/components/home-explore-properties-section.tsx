"use client";

import Link from "next/link";
import { Bath, Bed, Maximize } from "lucide-react";
import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatAudRentWeekly, formatAudSalePrice } from "@/lib/currency";
import {
  EXPLORE_TAB_LINKS,
  type ExploreTabId,
} from "@/lib/home-explore-listings";
import type { Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

function imageSrc(img: string | { src: string }) {
  return typeof img === "string" ? img : img.src;
}

function formatCardPrice(property: Property, tab: ExploreTabId) {
  return tab === "lease"
    ? formatAudRentWeekly(property.priceValue)
    : formatAudSalePrice(property.priceValue);
}

function ExplorePropertyCard({
  property,
  tab,
}: {
  property: Property;
  tab: ExploreTabId;
}) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition hover:border-foreground/20 hover:shadow-md"
    >
      <div className="relative aspect-[4/3]">
        <img
          src={imageSrc(property.img)}
          alt={property.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {property.type}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <span className="text-lg font-medium">{formatCardPrice(property, tab)}</span>
          <span className="rounded-full border border-border px-4 py-1 text-xs group-hover:bg-muted">
            View
          </span>
        </div>
        <h3 className="mb-1 font-medium">{property.title}</h3>
        <p className="mb-4 text-xs text-muted-foreground">{property.location}</p>
        <div className="flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          {tab === "lease" || property.beds > 0 ? (
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" /> {property.beds} Beds
            </span>
          ) : null}
          {tab === "lease" || property.baths > 0 ? (
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" /> {property.baths} Bathrooms
            </span>
          ) : null}
          <span className="flex items-center gap-1">
            <Maximize className="h-3.5 w-3.5" /> {property.sqm} m²
          </span>
        </div>
      </div>
    </Link>
  );
}

type HomeExplorePropertiesSectionProps = {
  listings: Record<ExploreTabId, Property[]>;
};

export function HomeExplorePropertiesSection({ listings }: HomeExplorePropertiesSectionProps) {
  const [activeTab, setActiveTab] = useState<ExploreTabId>("sell");
  const seeAllHref = EXPLORE_TAB_LINKS[activeTab].href;

  return (
    <section id="properties" className="mt-24 scroll-mt-28 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-4xl md:text-5xl">Explore Our Latest property</h2>
          <Link href={seeAllHref} className="text-sm underline underline-offset-4">
            See all
          </Link>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as ExploreTabId)}
          className="w-full"
        >
          <TabsList className="mb-8 h-auto w-full justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0 sm:w-auto">
            {(Object.keys(EXPLORE_TAB_LINKS) as ExploreTabId[]).map((tabId) => (
              <TabsTrigger
                key={tabId}
                value={tabId}
                className={cn(
                  "rounded-full border border-border bg-card px-5 py-2 text-sm shadow-none data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                )}
              >
                {EXPLORE_TAB_LINKS[tabId].label}
              </TabsTrigger>
            ))}
          </TabsList>

          {(Object.keys(EXPLORE_TAB_LINKS) as ExploreTabId[]).map((tabId) => {
            const items = listings[tabId];

            return (
              <TabsContent key={tabId} value={tabId} className="mt-0 focus-visible:outline-none">
                {items.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-3">
                    {items.map((property) => (
                      <ExplorePropertyCard key={property.id} property={property} tab={tabId} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-12 text-center text-sm text-muted-foreground">
                    No {EXPLORE_TAB_LINKS[tabId].label.toLowerCase()} listings yet.{" "}
                    <Link href={EXPLORE_TAB_LINKS[tabId].href} className="font-medium text-foreground underline">
                      Browse all
                    </Link>
                  </p>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
