import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { HeroNavBar } from "@/components/hero-nav-bar";
import heroBackground from "@/home/Instead_of_a_BMW,_have_202605252242.jpeg";
import homeBrandImage from "@/logo/RealEstateAgentsLogoPrimary 1.png";

const locations = [
  { label: "Melbourne", href: "/#properties" },
  { label: "Brisbane", href: "/#properties" },
  { label: "Gold Coast", href: "/#properties" },
  { label: "Overseas investments", href: "/off-market" },
] as const;

export function HomeHero() {
  return (
    <>
      <HeroNavBar activeLabel="Residential" heroId="home-hero" logo={homeBrandImage} />
      <section id="home-hero" className="relative min-h-screen w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={heroBackground}
            alt="S&R Estate Agents team"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div aria-hidden className="absolute inset-0 bg-black/50" />
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5 text-center">
          <div className="pointer-events-auto flex flex-col items-center">
            <Image
              src={homeBrandImage}
              alt="S&R Estate Agents"
              width={420}
              height={120}
              className="h-auto w-[min(70vw,22rem)] object-contain sm:w-[min(65vw,24rem)] md:w-[26rem] lg:w-[28rem]"
              priority
            />

            <p className="mt-6 max-w-2xl text-[10px] font-medium uppercase leading-relaxed tracking-[0.28em] text-white/90 sm:text-[11px] sm:tracking-[0.32em]">
              The most followed luxury real estate brand in Australia
            </p>

            <div className="mt-10 flex max-w-[min(100%,36rem)] flex-wrap items-stretch justify-center overflow-hidden rounded-sm border border-white/20 bg-black/35 backdrop-blur-sm sm:max-w-none sm:flex-nowrap">
              {locations.map((location, index) => (
                <div key={location.label} className="flex items-stretch">
                  {index > 0 && (
                    <span aria-hidden className="hidden w-px self-stretch bg-white/25 sm:block" />
                  )}
                  <Link
                    href={location.href}
                    className="px-4 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-white/10 sm:px-6 sm:text-[11px] sm:tracking-[0.24em] lg:px-8"
                  >
                    {location.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#properties"
          aria-label="Scroll to properties"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition hover:text-white"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={1.5} />
        </a>
      </section>
    </>
  );
}
