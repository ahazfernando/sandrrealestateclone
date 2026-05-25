"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Lock } from "lucide-react";
import { useState } from "react";

import { OffMarketPropertyCard } from "@/components/off-market/off-market-property-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getOffMarketPropertiesByRegion,
  OFF_MARKET_AUSTRALIA_INTRO,
  OFF_MARKET_REGIONS,
  type OffMarketRegionId,
} from "@/lib/off-market-regions";
import { cn } from "@/lib/utils";

export function HomeOffMarketSection() {
  const [activeRegion, setActiveRegion] = useState<OffMarketRegionId>("melbourne");
  const region = OFF_MARKET_REGIONS.find((r) => r.id === activeRegion)!;
  const preview = getOffMarketPropertiesByRegion(activeRegion).slice(0, 2);

  return (
    <section className="border-t border-border bg-[#070A0D] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-white/50">
              <Lock className="h-3.5 w-3.5" />
              Off Market
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Exclusive access before public launch
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-[15px] sm:leading-7">
              {OFF_MARKET_AUSTRALIA_INTRO}
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <div>
                <p className="font-display text-2xl font-bold">24H</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Avg. briefing turnaround
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold">10+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Years off-market expertise
                </p>
              </div>
            </div>

            <Link
              href="/off-market"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#070A0D] transition hover:bg-white/90"
            >
              Explore off-market
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">
              <Globe2 className="h-3.5 w-3.5" />
              Select market
            </p>
            <Tabs
              value={activeRegion}
              onValueChange={(value) => setActiveRegion(value as OffMarketRegionId)}
            >
              <TabsList className="mb-6 h-auto w-full flex-wrap justify-start gap-2 rounded-none bg-transparent p-0">
                {OFF_MARKET_REGIONS.map((r) => (
                  <TabsTrigger
                    key={r.id}
                    value={r.id}
                    className={cn(
                      "rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs shadow-none data-[state=active]:border-white data-[state=active]:bg-white data-[state=active]:text-[#070A0D] sm:text-sm",
                    )}
                  >
                    {r.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="relative mb-4 overflow-hidden rounded-xl border border-white/10">
              <div className="relative aspect-[21/9]">
                <Image src={region.heroImage} alt="" fill className="object-cover" sizes="50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">{region.tagline}</p>
                  <p className="font-medium text-white">{region.label}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {preview.map((property) => (
                <OffMarketPropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
