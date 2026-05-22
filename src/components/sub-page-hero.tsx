import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { HeroNavBar } from "@/components/hero-nav-bar";
import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import type { NavActiveLabel } from "@/lib/nav-types";
import { cn } from "@/lib/utils";

type SubPageHeroProps = {
  activeLabel: NavActiveLabel;
  eyebrow: string;
  title: string;
  description?: string;
  image: StaticImageData;
  variant?: "light" | "dark";
  cta?: { label: string; href: string };
};

export function SubPageHero({
  activeLabel,
  eyebrow,
  title,
  description,
  image,
  variant = "dark",
  cta,
}: SubPageHeroProps) {
  const isLight = variant === "light";

  return (
    <section
      id="page-hero"
      className={cn(
        "relative min-h-[min(52vh,480px)] w-full overflow-hidden sm:min-h-[min(58vh,520px)] lg:min-h-[min(64vh,580px)]",
        isLight && "min-h-screen bg-[#f5f0e8]",
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          isLight
            ? "bg-gradient-to-r from-[#f5f0e8] from-0% via-[#f5f0e8]/90 via-30% to-transparent to-65%"
            : "bg-gradient-to-t from-black/65 via-black/25 to-black/10",
        )}
      />

      <HeroNavBar activeLabel={activeLabel} solid />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14",
          isLight && "relative min-h-screen justify-center pb-10 pt-24 sm:pt-28",
        )}
      >
        <div className={cn("max-w-3xl", isLight && "max-w-2xl lg:max-w-[42rem]")}>
          {isLight && (
            <div className="mb-6 flex items-center gap-3 sm:mb-7">
              <Image
                src={navLogo}
                alt="S&R Estate Agents"
                width={40}
                height={40}
                className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-foreground/70 sm:text-[11px]">
                {eyebrow}
              </span>
            </div>
          )}

          {!isLight && (
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/75">
              {eyebrow}
            </p>
          )}

          <h1
            className={cn(
              "mt-3 max-w-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]",
              isLight
                ? "font-serif-display mt-0 text-[2rem] font-semibold leading-[1.14] text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
                : "text-4xl text-white",
            )}
          >
            {title}
          </h1>

          {description && (
            <p
              className={cn(
                "mt-5 max-w-lg text-sm leading-relaxed sm:text-[15px] sm:leading-7",
                isLight ? "text-foreground/75" : "text-white/85",
              )}
            >
              {description}
            </p>
          )}

          {cta && (
            <div className="mt-8">
              <Link
                href={cta.href}
                className={cn(
                  "inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-sm font-medium transition hover:opacity-90 sm:pl-7 sm:pr-2.5",
                  isLight
                    ? "bg-[#5c5749] text-white"
                    : "border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
                )}
              >
                {cta.label}
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full sm:h-10 sm:w-10",
                    isLight ? "bg-white/20" : "bg-white/15",
                  )}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
