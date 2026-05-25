"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { useState } from "react";

import { OffMarketPropertyCard } from "@/components/off-market/off-market-property-card";
import { OffMarketStats } from "@/components/off-market/off-market-stats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getOffMarketPropertiesByRegion,
  OFF_MARKET_REGIONS,
  type OffMarketRegionId,
} from "@/lib/off-market-regions";
import { cn } from "@/lib/utils";

export function OffMarketRegionsSection() {
  const [activeRegion, setActiveRegion] = useState<OffMarketRegionId>("melbourne");
  const region = OFF_MARKET_REGIONS.find((r) => r.id === activeRegion)!;
  const properties = getOffMarketPropertiesByRegion(activeRegion);
  const [featured, ...rest] = properties;

  return (
    <section id="regions" className="scroll-mt-24 border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              <Globe2 className="h-3.5 w-3.5" />
              International &amp; domestic corridors
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Explore off-market by location
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Select a market to view indicative opportunities and regional context. Full addresses
              and campaign detail are shared after buyer registration.
            </p>
          </div>
          <Link
            href="#register"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90 lg:self-auto"
          >
            Register for access
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Tabs
          value={activeRegion}
          onValueChange={(value) => setActiveRegion(value as OffMarketRegionId)}
          className="mt-10"
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-2 rounded-none bg-transparent p-0">
            {OFF_MARKET_REGIONS.map((r) => (
              <TabsTrigger
                key={r.id}
                value={r.id}
                className={cn(
                  "rounded-full border border-border bg-muted/30 px-5 py-2.5 text-sm shadow-none data-[state=active]:border-foreground data-[state=active]:bg-foreground data-[state=active]:text-background",
                )}
              >
                {r.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {OFF_MARKET_REGIONS.map((r) => (
            <TabsContent key={r.id} value={r.id} className="mt-8 focus-visible:outline-none">
              <div className="overflow-hidden rounded-2xl border border-border bg-muted/20">
                <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                  <div className="relative min-h-[220px] lg:min-h-[280px]">
                    <Image
                      src={r.heroImage}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/50" />
                    <div className="absolute bottom-5 left-5 right-5 lg:bottom-8 lg:left-8">
                      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70">
                        {r.tagline}
                      </p>
                      <p className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                        {r.label}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
                      {r.overview}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      {getOffMarketPropertiesByRegion(r.id).length} curated brief
                      {getOffMarketPropertiesByRegion(r.id).length === 1 ? "" : "s"} available
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <OffMarketStats />

      <div
        id="listings"
        className="scroll-mt-24 border-t border-white/10 bg-[#070A0D] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/50">
            {region.tagline}
          </p>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Off-market opportunities in {region.label}
          </h3>

          {properties.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
              {featured ? <OffMarketPropertyCard property={featured} featured /> : null}
              {rest.map((property) => (
                <OffMarketPropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center text-white/60">
              New briefs for {region.label} are added regularly. Register below to be notified first.
            </p>
          )}

          <p className="mt-8 text-center text-xs text-white/45">
            Indicative pricing only. Availability changes daily — register for current briefs in{" "}
            {region.label}.
          </p>
        </div>
      </div>
    </section>
  );
}
