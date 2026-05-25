import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";

import colomboPortCity from "@/home/ColomboPortCity.jpeg";
import heroImage from "@/home/generate_me_this_image_2K_202605222145.jpeg";
import navLogo from "@/logo/S&REstateAgentsLogoD1V1.png";
import { HeroNavBar } from "@/components/hero-nav-bar";
import { OFF_MARKET_AUSTRALIA_INTRO } from "@/lib/off-market-regions";

export function OffMarketHero() {
  return (
    <section id="page-hero" className="relative min-h-screen overflow-hidden bg-black">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[100rem] flex-col px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12">
        <div className="mt-auto flex w-full flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8 lg:pb-2">
          <div className="max-w-2xl lg:max-w-[44rem]">
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
              <Image
                src={navLogo}
                alt="S&R Estate Agents"
                width={40}
                height={40}
                className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/75 sm:text-[11px]">
                Off Market · Australia
              </span>
            </div>

            <h1 className="text-[2rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Exclusive property access before the public launch.
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-[15px] sm:leading-7">
              {OFF_MARKET_AUSTRALIA_INTRO}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-5">
              <Link
                href="#register"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#070A0D] transition hover:bg-white/90"
              >
                Register your brief
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="#regions"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-white/80"
              >
                Browse by region
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="shrink-0 sm:ml-auto">
            <div className="flex max-w-[min(100%,20rem)] items-center gap-3 rounded-2xl border border-white/60 bg-white/55 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:max-w-xs sm:gap-4 sm:p-4">
              <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-14">
                <Image src={colomboPortCity} alt="" fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/80">
                  <Lock className="h-3 w-3" />
                  Confidential
                </p>
                <p className="mt-1 text-xs font-medium leading-snug text-foreground sm:text-sm">
                  Melbourne, Sydney, Brisbane &amp; Sri Lanka corridors
                </p>
                <Link
                  href="#listings"
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition hover:text-foreground"
                >
                  View opportunities
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
