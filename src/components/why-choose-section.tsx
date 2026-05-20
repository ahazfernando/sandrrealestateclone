"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import familyImage from "@/home/FamilyImageD1.jpeg";
import agedResidents from "@/home/AgedResidents.jpeg";
import nextChapterImage from "@/home/e9267fe5bc428ce9174e12164bd09d25.jpg";

const services = [
  {
    image: familyImage,
    imageAlt: "Family in their kitchen at home",
    category: "Curated listings",
    title: "Find homes that fit your life",
    description:
      "Browse residences in prime neighborhoods — from starter homes to luxury estates tailored to how you live.",
  },
  {
    image: agedResidents,
    imageAlt: "Residents enjoying community life",
    category: "Expert guidance",
    title: "Guidance from trusted experts",
    description:
      "Our agents bring deep local market knowledge so you can buy or sell with clarity and confidence.",
  },
  {
    image: nextChapterImage,
    imageAlt: "Family outside their home",
    category: "End-to-end support",
    title: "A smooth path to your next chapter",
    description:
      "From first tour to closing day, we handle the details so you can focus on what matters most.",
  },
] as const;

function ServiceCard({ item, index }: { item: (typeof services)[number]; index: number }) {
  return (
    <article className="relative h-[min(420px,70vh)] w-full overflow-hidden rounded-3xl">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 72vw, 42vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

      <div className="absolute right-5 top-5 text-right">
        <p className="text-sm font-medium text-white">{item.category}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">What we offer</p>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-5 right-5 font-display text-6xl font-bold leading-none text-white/15"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-6 pr-20">
        <h3 className="text-xl font-semibold text-white md:text-2xl">{item.title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{item.description}</p>
      </div>
    </article>
  );
}

function ServicesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="min-w-0">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-4 flex">
          {services.map((item, index) => (
            <div
              key={item.title}
              className="min-w-0 shrink-0 grow-0 basis-[72%] pl-4 sm:basis-[52%] md:basis-[46%] lg:basis-[40%]"
            >
              <ServiceCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          aria-label="Previous slide"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-opacity",
            !canScrollPrev && "opacity-40",
          )}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          aria-label="Next slide"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity",
            !canScrollNext && "opacity-40",
          )}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function WhyChooseSection() {
  return (
    <section className="mt-20 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-screen-2xl py-10 md:py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-stretch lg:gap-16 xl:grid-cols-[minmax(0,30rem)_1fr]">
          <div className="flex min-h-[min(420px,70vh)] flex-col lg:min-h-full">
            <div>
              <div className="mb-8 flex items-center gap-4">
                <span className="text-sm font-medium tabular-nums text-muted-foreground">02</span>
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs tabular-nums text-muted-foreground/60">01 · 03</span>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Premium listings, seasoned agents, and a clear process whether you&apos;re buying,
                selling, or investing in property.
              </p>

              <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                / Why Opulent
              </p>
            </div>

            <div className="mt-auto pt-10 lg:pt-16">
              <h2 className="font-display text-5xl font-bold leading-[1.02] text-foreground md:text-6xl lg:text-7xl">
                Why choose us for your next move
              </h2>
              <Link
                href="#properties"
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card py-2 pl-4 pr-2 text-xs font-medium text-foreground transition-opacity hover:opacity-90"
              >
                View all properties
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <ServicesCarousel />
        </div>
      </div>
    </section>
  );
}
