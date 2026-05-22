import Image from "next/image";

import heroBackground from "@/assets/commercialpage/InquiriesImageD1.jpeg";
import { HeroNavBar } from "@/components/hero-nav-bar";

export function SellWithUsHero() {
  return (
    <section
      id="page-hero"
      className="relative min-h-[min(52vh,480px)] w-full overflow-hidden sm:min-h-[min(58vh,520px)] lg:min-h-[min(64vh,580px)]"
    >
      <Image
        src={heroBackground}
        alt="Luxury residential property interior"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10"
      />

      <HeroNavBar activeLabel="Residential" solid />

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/75">
          Partner With S&amp;R
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
          Sell With Us
        </h1>
      </div>
    </section>
  );
}
