"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles, Star } from "lucide-react";
import { useState } from "react";

import adminLogo from "@/home/sandragentsBlackD1.png";
import { properties } from "@/lib/properties";
import { teamMembers } from "@/lib/team-members";
import { cn } from "@/lib/utils";

const highlights = [
  {
    property: properties[0],
    label: "Luxury Family Living",
    index: "01",
  },
  {
    property: properties[1],
    label: "Melbourne City Prestige",
    index: "02",
  },
  {
    property: properties[2],
    label: "Coastal & Lifestyle Homes",
    index: "03",
  },
] as const;

const slides = [
  {
    title: "Discovering the Charms of Your Next Home",
    description:
      "Embark on a journey through Victoria's finest residences — from bayside family homes to investment-grade apartments, with expert guidance at every step.",
  },
  {
    title: "Where Lifestyle Meets Lasting Value",
    description:
      "Explore curated listings backed by local market insight, transparent appraisals, and a team dedicated to outcomes that exceed expectations.",
  },
  {
    title: "Your Property Story Starts Here",
    description:
      "Whether you are buying, selling, or leasing, we connect discerning clients with exceptional properties across Melbourne and regional Victoria.",
  },
] as const;

function HighlightCard({
  label,
  index,
  image,
  alt,
  active,
}: {
  label: string;
  index: string;
  image: (typeof properties)[number]["img"];
  alt: string;
  active?: boolean;
}) {
  return (
    <article
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden rounded-2xl transition duration-500 sm:rounded-3xl",
        active ? "ring-2 ring-foreground/15 shadow-md" : "opacity-85 hover:opacity-100",
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 30vw, 22vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
      <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-foreground shadow-sm sm:left-4 sm:top-4">
        <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-4 sm:p-5">
        <p className="max-w-[70%] text-sm font-medium leading-snug text-white sm:text-base">
          {label}
        </p>
        <span className="font-display text-2xl font-bold text-white/90 sm:text-3xl">{index}</span>
      </div>
    </article>
  );
}

export function HomeDiscoverSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = slides.length;

  const goPrev = () => setActiveIndex((i) => (i - 1 + slideCount) % slideCount);
  const goNext = () => setActiveIndex((i) => (i + 1) % slideCount);
  const slide = slides[activeIndex];
  const avatars = teamMembers.slice(0, 5);

  return (
    <section className="border-t border-border bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto w-full max-w-screen-2xl">
        <div className="mb-8 flex items-center gap-4">
          <span className="text-sm font-medium tabular-nums text-muted-foreground">01</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs tabular-nums text-muted-foreground/60">02 · 03</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {highlights.map((item, i) => (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className="text-left"
                  aria-label={`Highlight ${item.label}`}
                  aria-pressed={activeIndex === i}
                >
                  <HighlightCard
                    label={item.label}
                    index={item.index}
                    image={item.property.img}
                    alt={item.property.title}
                    active={activeIndex === i}
                  />
                </button>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground transition-opacity duration-300 sm:text-4xl xl:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {slide.description}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous highlight"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-muted"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next highlight"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-muted"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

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

          <aside className="flex flex-col justify-between rounded-3xl border border-border bg-muted/30 p-6 sm:p-8 lg:min-h-[480px]">
            <div>
              <Link href="/" className="inline-block">
                <Image
                  src={adminLogo}
                  alt="S&R Estate Agents"
                  width={160}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Est. 2024 · Melbourne &amp; Victoria
              </p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
                Immerse yourself in a boutique real estate experience where local expertise meets
                white-glove service. From first appraisal to settlement, we guide buyers, sellers,
                and investors through every chapter with clarity and care.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex -space-x-2.5">
                  {avatars.map((member) => (
                    <Image
                      key={member.name}
                      src={member.image}
                      alt={member.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">2,500+ happy clients</p>
                  <p className="text-xs text-muted-foreground">
                    Residential, lease &amp; commercial
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Discover why families and investors trust S&amp;R for appraisals, off-market access,
                and results that speak for themselves.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  4.9
                </span>
                <Link
                  href="#testimonials"
                  className="inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Client Reviews
                </Link>
              </div>

              <ul className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                {[
                  { value: "15+", label: "Years combined experience" },
                  { value: "48h", label: "Typical appraisal turnaround" },
                  { value: "100%", label: "Licensed & insured agents" },
                  { value: "24/7", label: "Enquiry support for clients" },
                ].map((stat) => (
                  <li key={stat.label}>
                    <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
