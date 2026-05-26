"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Headphones, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { useState } from "react";

import apartmentsImage from "@/home/Generate_me_this_image_so_202605252111.jpeg";
import affordableHousingImage from "@/home/bf43c370cf09db81d1311954351a0ecd.jpg";
import colomboPortCity from "@/home/ColomboPortCity.jpeg";
import { properties, type PropertyImage } from "@/lib/properties";
import { cn } from "@/lib/utils";

const metrics: {
  value: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "10+", label: "Years within the Industry", icon: TrendingUp },
  { value: "24 h", label: "Typical appraisal turnaround", icon: Clock },
  { value: "100%", label: "Licensed & insured agents", icon: ShieldCheck },
  { value: "24/7", label: "Enquiry support for clients", icon: Headphones },
];

function DiscoverMetricsCard() {
  return (
    <aside
      aria-label="S&R Estate Agents key metrics"
      className="relative w-full shrink-0 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-muted/70 via-background to-muted/40 shadow-[0_1px_0_0_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.08)] lg:w-[min(100%,34rem)] xl:w-[min(100%,42rem)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-foreground/[0.04]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-foreground/[0.03]"
      />

      <div className="relative border-b border-border/70 px-4 py-3 sm:px-5 sm:py-3.5">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Why clients choose us
        </p>
        <p className="mt-0.5 font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Results you can measure
        </p>
      </div>

      <ul className="relative grid gap-2 p-2.5 sm:grid-cols-2 sm:gap-2.5 sm:p-3">
        {metrics.map((stat) => {
          const Icon = stat.icon;

          return (
            <li
              key={stat.label}
              className="flex gap-2.5 rounded-xl border border-border/80 bg-background/90 p-2.5 transition-colors hover:border-foreground/15 hover:bg-background sm:p-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background shadow-sm">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-2xl font-bold leading-none tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-foreground/90 sm:text-base">
                  {stat.label}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

const highlights = [
  {
    property: properties[0],
    category: "Luxury Living",
    headline: "Luxury family living",
    accent:
      "Spacious homes in established neighborhoods with room to grow, entertain, and unwind.",
    index: "01",
  },
  {
    image: affordableHousingImage,
    alt: "Affordable apartment and housing community",
    category: "Affordable Housing",
    headline: "Homes within your Reach",
    accent: "Affordable and Convenient Living",
    index: "04",
  },
  {
    image: apartmentsImage,
    alt: "Modern apartment living with city skyline views",
    category: "Apartments",
    headline: "Apartments & city living",
    accent:
      "Inner-city apartments and penthouses, from first-home buyers to investors seeking lock-and-leave convenience.",
    index: "02",
  },
  {
    property: properties[2],
    category: "Coastal Lifestyle",
    headline: "Coastal & lifestyle homes",
    accent: "Bayside retreats and weekend escapes where light, water, and outdoor living meet.",
    index: "03",
  },
  {
    image: colomboPortCity,
    alt: "Colombo Port City overseas investment development",
    category: "Global Investment",
    headline: "Overseas investment",
    accent:
      "Curated international opportunities with local due diligence and end-to-end advisory support.",
    index: "05",
  },
] as const;

const discoverCopy = {
  title: ["Discovering the Charms", "Your Next Safe Haven"] as const,
  description:
    "Embark on a journey through Victoria's finest residences from bayside family homes to investment-grade apartments, with expert guidance at every step.",
} as const;

function HighlightCard({
  category,
  headline,
  accent,
  index,
  image,
  alt,
  active,
}: {
  category: string;
  headline: string;
  accent: string;
  index: string;
  image: PropertyImage;
  alt: string;
  active?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative aspect-[3/4] w-full overflow-hidden rounded-2xl transition duration-500 sm:rounded-3xl",
        active ? "ring-2 ring-foreground/20 shadow-lg" : "opacity-90 hover:opacity-100",
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(max-width: 1024px) 45vw, 20vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />

      <div className="absolute right-3 top-3 z-10 text-right sm:right-4 sm:top-4">
        <p className="text-[10px] font-medium text-white sm:text-xs">{category}</p>
        <p className="text-[9px] uppercase tracking-[0.2em] text-white/60 sm:text-[10px]">
          What we offer
        </p>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 right-3 font-display text-4xl font-bold leading-none text-white/15 sm:bottom-4 sm:right-4 sm:text-5xl"
      >
        {index}
      </span>

      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 pr-14 sm:p-5 sm:pr-16 lg:p-6 lg:pr-20">
        <h3 className="font-display text-base font-semibold leading-tight text-white sm:text-lg lg:text-xl">
          {headline}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
          {accent}
        </p>
      </div>
    </article>
  );
}

export function HomeDiscoverSection() {
  const [activeHighlight, setActiveHighlight] = useState(0);

  return (
    <section className="border-t border-border bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto w-full max-w-screen-2xl">
        <div className="mb-8 flex items-center gap-4">
          <span className="text-sm font-medium tabular-nums text-muted-foreground">01</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs tabular-nums text-muted-foreground/60">02 · 03 · 04 · 05</span>
        </div>

        <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {highlights.map((item, i) => {
            const image = "property" in item ? item.property.img : item.image;
            const alt = "property" in item ? item.property.title : item.alt;

            return (
              <button
                key={item.index}
                type="button"
                onClick={() => setActiveHighlight(i)}
                className="min-w-0 text-left"
                aria-label={`Highlight ${item.headline}`}
                aria-pressed={activeHighlight === i}
              >
                <HighlightCard
                  category={item.category}
                  headline={item.headline}
                  accent={item.accent}
                  index={item.index}
                  image={image}
                  alt={alt}
                  active={activeHighlight === i}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10 xl:gap-12">
          <div className="min-w-0 flex-1 lg:max-w-xl xl:max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl xl:text-5xl">
              {discoverCopy.title[0]}
              <br />
              {discoverCopy.title[1]}
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {discoverCopy.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/for-sale"
                className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Browse listings
              </Link>
              <Link
                href="/request-appraisal"
                className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Request appraisal
              </Link>
            </div>
          </div>

          <DiscoverMetricsCard />
        </div>
      </div>
    </section>
  );
}
