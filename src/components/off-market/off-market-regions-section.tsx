"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, Lock, MapPin, Sparkles } from "lucide-react";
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

const SECTION_WIDTH = "mx-auto w-full max-w-[100rem]";

export function OffMarketRegionsSection() {
  const [activeRegion, setActiveRegion] = useState<OffMarketRegionId>("melbourne");
  const region = OFF_MARKET_REGIONS.find((r) => r.id === activeRegion)!;
  const properties = getOffMarketPropertiesByRegion(activeRegion);
  const briefCount = properties.length;

  return (
    <section
      id="regions"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-[#f6f4f0]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-40 h-56 w-56 rounded-full bg-stone-300/40 blur-3xl"
      />

      <Tabs
        value={activeRegion}
        onValueChange={(value) => setActiveRegion(value as OffMarketRegionId)}
      >
        <div
          className={cn(
            SECTION_WIDTH,
            "relative px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14",
          )}
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground shadow-sm backdrop-blur-sm sm:text-[11px]">
                <Globe2 className="h-3.5 w-3.5 shrink-0 text-foreground/70" />
                International &amp; domestic corridors
              </p>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                Explore off-market by location
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">
                Select a market to view indicative opportunities and regional context. Full addresses
                and campaign detail are shared after buyer registration.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-foreground/10 pt-6 sm:gap-10">
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    24H
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Avg. briefing turnaround
                  </p>
                </div>
                <div className="hidden h-12 w-px shrink-0 bg-border sm:block" aria-hidden />
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    10+
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Years off-market expertise
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="#register"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-foreground py-3 pl-6 pr-3 text-sm font-medium text-background shadow-lg shadow-black/10 transition hover:opacity-90"
            >
              Register for access
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/15">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="mt-10 lg:mt-12">
            {OFF_MARKET_REGIONS.map((r) => {
              const count = getOffMarketPropertiesByRegion(r.id).length;

              return (
                <TabsContent
                  key={r.id}
                  value={r.id}
                  className="animate-in fade-in-50 duration-300 focus-visible:outline-none"
                >
                  <div className="group overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-white shadow-[0_32px_80px_-40px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.04] transition-shadow hover:shadow-[0_40px_96px_-36px_rgba(0,0,0,0.22)]">
                    <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:min-h-[320px]">
                        <Image
                          src={r.heroImage}
                          alt=""
                          fill
                          className="object-cover transition duration-700 group-hover:scale-[1.02]"
                          sizes="(max-width: 1024px) 100vw, 65vw"
                          priority={r.id === activeRegion}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5 lg:bg-gradient-to-r lg:from-black/60 lg:via-black/20 lg:to-transparent" />
                        <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#070A0D] shadow-sm">
                            <Lock className="h-3 w-3" />
                            Confidential
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/80">
                            <MapPin className="h-3 w-3" />
                            {r.tagline}
                          </p>
                          <p className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-[2.5rem]">
                            {r.label}
                          </p>
                        </div>
                      </div>

                      <div className="relative flex flex-col justify-between gap-8 border-t border-foreground/8 bg-gradient-to-br from-[#faf9f7] via-white to-[#f0ebe3] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10 xl:p-12">
                        <div
                          aria-hidden
                          className="pointer-events-none absolute right-0 top-0 h-32 w-32 bg-gradient-to-bl from-amber-100/50 to-transparent"
                        />
                        <div className="relative">
                          <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            <Sparkles className="h-3.5 w-3.5 text-amber-700/80" />
                            Market snapshot
                          </p>
                          <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-[15px] sm:leading-7">
                            {r.overview}
                          </p>
                          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white px-4 py-2 text-xs font-semibold text-foreground shadow-sm">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                              {count}
                            </span>
                            curated brief{count === 1 ? "" : "s"} available
                          </p>
                        </div>
                        <div className="relative flex flex-wrap gap-3">
                          <Link
                            href="#listings"
                            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-md transition hover:opacity-90"
                          >
                            View opportunities
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          <Link
                            href="#register"
                            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/80 px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition hover:bg-white"
                          >
                            Join the register
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </div>
        </div>

        <OffMarketStats />

        <div
          id="listings"
          className="scroll-mt-24 border-t border-white/10 bg-[#070A0D] py-14 text-white sm:py-16 lg:py-20"
        >
          <div className={cn(SECTION_WIDTH, "px-4 sm:px-6 lg:px-10 xl:px-14")}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/50">
                  {region.tagline}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  Off-market opportunities in {region.label}
                </h3>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <TabsList className="inline-flex h-auto w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm">
                  {OFF_MARKET_REGIONS.map((r) => (
                    <TabsTrigger
                      key={r.id}
                      value={r.id}
                      className={cn(
                        "shrink-0 rounded-full px-4 py-2 text-sm font-medium text-white/65 shadow-none transition-all",
                        "hover:text-white",
                        "data-[state=active]:bg-white data-[state=active]:text-[#070A0D] data-[state=active]:shadow-md",
                      )}
                    >
                      {r.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {briefCount > 0 ? (
                  <p className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70">
                    {briefCount} confidential brief{briefCount === 1 ? "" : "s"}
                  </p>
                ) : null}
              </div>
            </div>

            {properties.length > 0 ? (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:items-stretch">
                {properties.map((property) => (
                  <OffMarketPropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <p className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center text-white/60">
                New briefs for {region.label} are added regularly. Register below to be notified first.
              </p>
            )}

            <p className="mt-8 text-center text-xs text-white/45">
              Indicative pricing only. Availability changes daily, register for current briefs in{" "}
              {region.label}.
            </p>
          </div>
        </div>
      </Tabs>
    </section>
  );
}
