"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import reviewImageOne from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import reviewImageTwo from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";
import reviewImageThree from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";

type Review = {
  image: StaticImageData;
  imageAlt: string;
  quote: string;
  detail: string;
  purchase: string;
  name: string;
  timeAgo: string;
};

const reviews: Review[] = [
  {
    image: reviewImageOne,
    imageAlt: "Family home interior",
    quote:
      "S&R made selling our family home feel effortless. Their appraisal was spot-on, and we achieved a result well above what we expected — all within three weeks on market.",
    detail:
      "Every step was handled with care — from staging advice through to negotiation — so we could focus on our move without second-guessing the process.",
    purchase: "Family Home",
    name: "Sarah Thompson",
    timeAgo: "3 months ago",
  },
  {
    image: reviewImageTwo,
    imageAlt: "Investment property interior",
    quote:
      "From the first consultation to settlement, the team was transparent, responsive, and genuinely invested in our outcome. We would not hesitate to recommend them.",
    detail:
      "Their market knowledge helped us secure a strong rental yield and a tenant within the first fortnight — exactly the outcome we were hoping for.",
    purchase: "Investment Property",
    name: "James Mitchell",
    timeAgo: "5 months ago",
  },
  {
    image: reviewImageThree,
    imageAlt: "Luxury apartment interior",
    quote:
      "We needed a clear picture of our property's value before upgrading. The appraisal was detailed, honest, and gave us the confidence to move forward with our next purchase.",
    detail:
      "The report broke down comparable sales and suburb trends in plain language, which made planning our upgrade timeline straightforward and stress-free.",
    purchase: "Luxury Apartment",
    name: "Emily Chen",
    timeAgo: "2 months ago",
  },
];

function StarRating({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-0.5", className)} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-amber-500 text-amber-500 sm:h-4 sm:w-4"
        />
      ))}
    </div>
  );
}

function ReviewSlide({ review }: { review: Review }) {
  return (
    <div className="grid min-w-0 items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
      <div className="relative min-h-[260px] overflow-hidden rounded-3xl sm:min-h-[300px] md:min-h-[360px] lg:min-h-[400px]">
        <Image
          src={review.image}
          alt={review.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-col justify-center md:py-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-muted-foreground sm:text-[11px]">
          Client Review
        </p>

        <StarRating className="mt-3 sm:mt-4" />

        <blockquote className="mt-3 sm:mt-4">
          <p className="text-sm leading-relaxed text-foreground/80 sm:text-[15px] sm:leading-7">
            {review.quote}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            {review.detail}
          </p>
        </blockquote>

        <footer className="mt-8 border-t border-border/80 pt-6 sm:mt-9 sm:pt-7">
          <p className="font-serif-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {review.purchase}
          </p>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {review.name}
          </p>
          <p className="mt-1 text-xs text-muted-foreground/75">{review.timeAgo}</p>

          <Link
            href="#appraisal-form"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-background transition hover:opacity-90 sm:mt-7"
          >
            Request Your Appraisal
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </footer>
      </div>
    </div>
  );
}

export function ClientReviewsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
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

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  return (
    <section className="bg-neutral-50 px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl text-center md:text-left">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-3 text-sm leading-relaxed text-muted-foreground md:mx-0 sm:text-[15px] sm:leading-7">
            Real stories from homeowners who trusted S&amp;R Estate Agents for appraisals, sales,
            and their next move — delivered with clarity, care, and results that speak for
            themselves.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {reviews.map((review) => (
                <div key={review.name} className="min-w-0 shrink-0 grow-0 basis-full">
                  <ReviewSlide review={review} />
                </div>
              ))}
            </div>
          </div>

          <div className="-mt-1 flex items-center justify-between gap-6 sm:mt-1">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-foreground transition hover:bg-muted sm:h-10 sm:w-10"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition hover:opacity-90 sm:h-10 sm:w-10"
              >
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </button>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={selectedIndex === index}
                  aria-label={`Go to review ${index + 1}`}
                  onClick={() => scrollTo(index)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    selectedIndex === index
                      ? "w-7 bg-foreground"
                      : "w-2 bg-foreground/20 hover:bg-foreground/35",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
