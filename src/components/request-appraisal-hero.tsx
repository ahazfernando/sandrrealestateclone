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
  title = "Discover What Your Home|Is Really Worth",
  description = "Get a clear, no-obligation market appraisal backed by local sales data and trusted advisors who know Melbourne inside out.",
}: RequestAppraisalHeroProps) {
  return (
    <section id="page-hero" className="relative w-full bg-white">
      <HeroNavBar activeLabel={activeLabel} solid />

      <div className="relative min-h-screen">
        {/* Typography sits behind the property image */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[min(100%,92rem)] flex-col items-center px-4 pb-0 pt-28 text-center sm:px-6 sm:pt-32 lg:px-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-muted-foreground sm:text-[11px]">
            {eyebrow}
          </p>
          <h1
            className={cn(
              "font-display mt-5 w-full max-w-none px-1 text-[clamp(2.25rem,6.8vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-foreground/90",
              "sm:mt-6 sm:leading-[0.93] lg:text-[clamp(2.5rem,5.8vw,5.25rem)]",
            )}
          >
            {title.includes("|")
              ? title.split("|").map((line, index) => (
                  <span key={index} className="block">
                    {line.trim()}
                  </span>
                ))
              : title}
          </h1>
          {description ? (
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-7 sm:text-[15px] sm:leading-7">
              {description}
            </p>
          ) : null}
        </div>

        {/* Full image — no top crop; pulled up to meet the headline */}
        <div className="relative z-20 -mt-[14vh] w-full sm:-mt-[18vh] md:-mt-[20vh] lg:-mt-[22vh] xl:-mt-[24vh]">
          <Image
            src={appraisalsHeroImage}
            alt="Luxury home at twilight"
            width={1920}
            height={1080}
            priority
            className="block h-auto w-full"
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
