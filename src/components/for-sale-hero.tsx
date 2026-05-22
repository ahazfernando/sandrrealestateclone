import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import agent03 from "@/estateagents/RealEstateAgent03.jpg";
import agent04 from "@/estateagents/RealEstateAgent04.jpg";
import heroImage from "@/personalresidence/Generate_me_this_IMage_2K_202605202125.jpeg";
import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import { HeroNavBar } from "@/components/hero-nav-bar";

const agentAvatars = [agent01, agent02, agent03, agent04] as const;

export function ForSaleHero() {
  return (
    <section id="page-hero" className="relative min-h-screen overflow-hidden bg-[#f5f0e8]">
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

      <div className="relative z-10 mx-auto flex min-h-screen max-w-screen-2xl flex-col px-5 pb-10 sm:px-8 lg:px-10">
        <div className="flex max-w-2xl flex-1 flex-col justify-center pt-24 sm:pt-28 lg:max-w-[42rem] lg:pt-32">
          <div className="mb-6 flex items-center gap-3 sm:mb-7">
            <Image
              src={navLogo}
              alt="S&R Estate Agents"
              width={40}
              height={40}
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-foreground/70 sm:text-[11px]">
              For Sale
            </span>
          </div>

          <h1 className="font-serif-display text-[2rem] font-semibold leading-[1.14] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Exceptional homes, thoughtfully presented
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-foreground/75 sm:text-[15px] sm:leading-7">
            From coastal retreats to city residences explore our curated residential listings across
            Melbourne and Victoria with local expertise at every step.
          </p>

          <div className="mt-8 sm:mt-9">
            <Link
              href="#listings"
              className="inline-flex items-center gap-4 rounded-full bg-[#5c5749] py-2 pl-6 pr-2 text-sm font-medium text-white transition hover:opacity-90 sm:pl-7 sm:pr-2.5"
            >
              Browse listings
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 sm:h-10 sm:w-10">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 sm:mt-12">
            <div className="flex -space-x-2.5">
              {agentAvatars.map((avatar, index) => (
                <span
                  key={index}
                  className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-[#f5f0e8] sm:h-10 sm:w-10"
                >
                  <Image
                    src={avatar}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="40px"
                  />
                </span>
              ))}
            </div>
            <p className="text-xs text-foreground/70 sm:text-sm">
              Trusted by buyers across Victoria
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
