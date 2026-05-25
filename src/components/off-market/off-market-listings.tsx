import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { OffMarketPropertyCard } from "@/components/off-market/off-market-property-card";
import type { Property } from "@/lib/properties";

type OffMarketListingsProps = {
  properties: Property[];
};

export function OffMarketListings({ properties }: OffMarketListingsProps) {
  const [featured, ...rest] = properties;

  return (
    <section
      id="listings"
      className="scroll-mt-24 border-t border-white/10 bg-[#070A0D] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/50 sm:text-[11px]">
              Exclusive access
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Curated off-market opportunities
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-[15px] sm:leading-7">
              Preview a selection of discreet listings available to registered buyers. Full address,
              campaign strategy, and inspection times are shared after qualification.
            </p>
          </div>
          <Link
            href="#register"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-white px-6 py-3 text-sm font-medium text-[#070A0D] transition hover:bg-white/90 lg:self-auto"
          >
            Register for access
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {properties.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
            {featured ? <OffMarketPropertyCard property={featured} featured /> : null}
            {rest.map((property) => (
              <OffMarketPropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center text-white/60">
            New off-market briefs are added weekly. Register below to be notified first.
          </p>
        )}

        <p className="mt-10 text-center text-xs text-white/45">
          Indicative pricing only. Availability changes daily — register to receive current briefs.
        </p>
      </div>
    </section>
  );
}
