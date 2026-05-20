import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

import heroImage from "@/personalresidence/Generate_me_this_IMage_2K_202605202125.jpeg";
import { HeroNavBar } from "@/components/hero-nav-bar";
import { properties } from "@/lib/properties";

const PAGE_DESCRIPTION =
  "Discover exceptional homes across Melbourne and Victoria from coastal retreats to inner-city residences, each listing curated for quality, location, and long-term value.";

const TAGS = ["Premium locations", "Expert guidance", "Transparent process"] as const;

export function ForSaleHero() {
  const productCount = properties.length;

  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-[#f5f0e8] lg:min-h-[80vh]">
      <HeroNavBar activeLabel="Residential" solid />

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f5f0e8] from-0% via-[#f5f0e8]/90 via-30% to-transparent to-65%" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16 lg:pt-32">
        <nav className="mb-4 flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/50" aria-hidden />
          <Link
            href="/for-sale"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Residential
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/50" aria-hidden />
          <span className="font-medium text-foreground">For Sale</span>
        </nav>

        <Link
          href="/"
          className="group mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Home
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Residential Listings
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              For Sale
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              {PAGE_DESCRIPTION}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-border/80 bg-white/80 px-6 py-4 text-center backdrop-blur-sm lg:text-right">
            <p className="font-display text-3xl font-bold text-foreground">{productCount}</p>
            <p className="text-sm text-muted-foreground">Properties Available</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/80 bg-white/80 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
