import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";

import reviewImage from "@/estateagents/RealEstateAsset.png";

function OutlinedQuoteIcon() {
  return (
    <svg
      viewBox="-4 -2 80 60"
      aria-hidden
      className="h-12 w-[4.25rem] shrink-0 overflow-visible text-neutral-400 sm:h-14 sm:w-[4.75rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 44c0-14 8-22 18-22v8c-6 0-10 5-10 14H8zm28 0c0-14 8-22 18-22v8c-6 0-10 5-10 14H36z" />
    </svg>
  );
}

function StarRating({ rating = 4.5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const fill = rating - index;

        if (fill >= 1) {
          return (
            <Star
              key={index}
              className="h-5 w-5 fill-orange-400 text-orange-400 sm:h-[22px] sm:w-[22px]"
            />
          );
        }

        if (fill >= 0.5) {
          return (
            <span key={index} className="relative h-5 w-5 sm:h-[22px] sm:w-[22px]">
              <Star className="absolute inset-0 h-full w-full text-orange-400" />
              <span className="absolute inset-0 w-1/2 overflow-hidden">
                <Star className="h-full w-full fill-orange-400 text-orange-400" />
              </span>
            </span>
          );
        }

        return <Star key={index} className="h-5 w-5 text-orange-400 sm:h-[22px] sm:w-[22px]" />;
      })}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="mt-16 w-full scroll-mt-28 bg-white px-4 py-12 sm:px-6 sm:py-14 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            Source of our Success
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </p>

          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-[2.75rem]">
            What Our Clients Say
          </h2>

          <div className="mt-8 flex gap-4 sm:mt-10 sm:gap-5">
            <OutlinedQuoteIcon />

            <blockquote className="min-w-0 flex-1">
              <StarRating rating={4.5} />

              <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-[0.9375rem] sm:leading-relaxed">
                We were searching for the right family home for months with no luck. The team
                sourced the perfect property within days. Super reliable, and everything was exactly
                as promised from the first viewing through to closing.
              </p>

              <footer className="mt-5">
                <cite className="not-italic">
                  <p className="text-base font-semibold text-foreground sm:text-lg">
                    Jayden Perera
                  </p>
                  <p className="mt-0.5 text-sm text-foreground/60">Colombo, Sri Lanka</p>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>

        <Image
          src={reviewImage}
          alt="Modern property exterior"
          className="h-auto w-full rounded-2xl object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
