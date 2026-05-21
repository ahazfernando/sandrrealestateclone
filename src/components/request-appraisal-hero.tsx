import Image from "next/image";

import appraisalsHeroImage from "@/assets/realtorteam/AppraisalsFormHeader.png";
import { HeroNavBar } from "@/components/hero-nav-bar";
import type { NavActiveLabel } from "@/lib/nav-types";
import { cn } from "@/lib/utils";

type RequestAppraisalHeroProps = {
  activeLabel?: NavActiveLabel;
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function RequestAppraisalHero({
  activeLabel = "Residential",
  eyebrow = "Free Property Appraisal",
  title = "Discover What Your Home Is Really Worth",
  description = "Get a clear, no-obligation market appraisal backed by local sales data and trusted advisors who know Melbourne inside out.",
}: RequestAppraisalHeroProps) {
  return (
    <section className="relative min-h-[min(56vh,500px)] w-full overflow-hidden sm:min-h-[min(62vh,560px)] lg:min-h-[min(68vh,620px)]">
      <Image
        src={appraisalsHeroImage}
        alt="Luxury home at twilight"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 bg-black/45" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/20"
      />

      <HeroNavBar activeLabel={activeLabel} solid />

      <div className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-white/80 sm:text-[11px]">
            {eyebrow}
          </p>
          <h1
            className={cn(
              "font-display mt-4 text-[2rem] font-bold leading-[1.12] tracking-tight text-white",
              "sm:mt-5 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]",
            )}
          >
            {title}
          </h1>
          {description ? (
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-[15px] sm:leading-7">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
