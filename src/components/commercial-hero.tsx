import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

import heroProperty from "@/assets/commercialpage/InquiryPage.png";
import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import detailThumb from "@/assets/realtorteam/6181ff8342d912a3ef2e960d931d32cd.webp";
import { HeroNavBar } from "@/components/hero-nav-bar";

export function CommercialHero() {
  return (
    <section id="page-hero" className="relative min-h-screen overflow-hidden bg-white">
      <HeroNavBar activeLabel="Commercial" solid />

      {/* Full-width hero background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={heroProperty}
          alt=""
          fill
          priority
          className="object-cover object-bottom"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white from-25% via-white/75 via-45% to-transparent to-70%" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[100rem] flex-col px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12">
        <div className="max-w-2xl pt-24 sm:pt-28 lg:max-w-[44rem] lg:pt-32">
          <div className="mb-6 flex items-center gap-3 sm:mb-7">
            <Image
              src={navLogo}
              alt="S&R Estate Agents"
              width={40}
              height={40}
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Commercial
            </span>
          </div>

          <h1 className="text-[2rem] font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            Innovating luxury commercial real estate for growth and inspiration
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-[15px] sm:leading-7">
            Market insight backed by experience. Quality you feel in every transaction, from first
            inquiry to settlement.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-5">
            <Link
              href="/request-appraisal"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Request an appraisal
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <button
              type="button"
              className="inline-flex items-center gap-3 text-sm font-medium text-foreground transition hover:text-muted-foreground"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white shadow-sm">
                <Play className="h-4 w-4 fill-foreground text-foreground" />
              </span>
              Watch our commercial story
            </button>
          </div>
        </div>

        {/* Glass inquiry card bottom-left */}
        <div className="mt-auto pb-6 sm:pb-8 lg:pb-12">
          <div className="flex max-w-[min(100%,20rem)] items-center gap-3 rounded-2xl border border-white/60 bg-white/55 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:max-w-xs sm:gap-4 sm:p-4">
            <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-14">
              <Image src={detailThumb} alt="" fill className="object-cover" sizes="56px" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium leading-snug text-foreground sm:text-sm">
                Tailored approach to every commercial brief
              </p>
              <Link
                href="/request-appraisal"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition hover:text-foreground"
              >
                Enquire now
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
