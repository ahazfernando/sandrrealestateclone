"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronUp, Search, Star, User } from "lucide-react";

import avatar1 from "@/estateagents/RealEstateAgent01.jpg";
import avatar2 from "@/estateagents/RealEstateAgent02.webp";
import avatar3 from "@/estateagents/RealEstateAgent03.jpg";
import heroBg from "@/home/e9267fe5bc428ce9174e12164bd09d25.jpg";
import villaMelbourne from "@/home/Give_the_image_again_2K_202605182232.jpeg";
import villaFeatured from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";
import { CountUp } from "@/components/count-up";
import { HeroNavBar } from "@/components/hero-nav-bar";

const stats = [
  { value: "197k+", label: "Satisfied Clients" },
  { value: "2,400+", label: "Properties Sold" },
  { value: "47K+", label: "Property Options" },
] as const;

const propertyTypeOptions = [
  { label: "Residential", href: "/for-sale" },
  { label: "Commercial", href: "/commercial/for-sale" },
  { label: "Rental", href: "/for-lease" },
] as const;

const locationOptions = [
  { label: "Melbourne", href: "/for-sale" },
  { label: "Victoria", href: "/for-lease" },
  { label: "Commercial", href: "/commercial" },
] as const;

const selectClassName =
  "h-11 min-w-[9.5rem] cursor-pointer appearance-none rounded-full border-0 bg-card py-3 pl-5 pr-10 text-sm font-medium text-foreground shadow-sm transition hover:bg-card/90 focus:outline-none focus:ring-2 focus:ring-white/40";

export function AboutUsHero() {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    if (href) router.push(href);
  };

  return (
    <section className="relative w-full px-4 pb-8 pt-24 md:px-8 md:pb-12 md:pt-28">
      <HeroNavBar activeLabel="About" solid />

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image src={heroBg} alt="" fill className="object-cover" priority sizes="100vw" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30"
        />
      </div>

      {/* Card */}
      <div className="mx-auto max-w-[1400px] overflow-visible rounded-3xl bg-card shadow-2xl shadow-black/20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.25fr]">
          {/* LEFT */}
          <div className="flex flex-col p-6 md:p-10">
            {/* Headline */}
            <div className="mt-2 flex items-start justify-between gap-6 md:mt-0">
              <h1 className="font-display text-5xl leading-[0.95] text-foreground md:text-6xl lg:text-7xl">
                Your premium property partner.
              </h1>
              <div className="relative -mt-2 h-24 w-24 shrink-0 md:h-28 md:w-28">
                <span className="absolute right-0 top-0 h-11 w-11 overflow-hidden rounded-full border-2 border-card md:h-12 md:w-12">
                  <Image
                    src={avatar1}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="48px"
                  />
                </span>
                <span className="absolute left-0 top-6 h-12 w-12 overflow-hidden rounded-full border-2 border-card md:h-14 md:w-14">
                  <Image
                    src={avatar2}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="56px"
                  />
                </span>
                <span className="absolute bottom-0 right-1 h-11 w-11 overflow-hidden rounded-full border-2 border-card md:h-12 md:w-12">
                  <Image
                    src={avatar3}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="48px"
                  />
                </span>
              </div>
            </div>

            {/* Acquainted divider */}
            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">
                Let&apos;s get acquainted!
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Description + CTA */}
            <div className="mt-6 grid grid-cols-[auto_1fr_auto] items-start gap-5">
              <span className="mt-1 text-xs font-medium text-muted-foreground">01</span>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:max-w-lg">
                Premium residential, commercial, and rental properties across Melbourne and
                Victoria, guided by trusted local expertise.
              </p>
              <Link
                href="/about/founders"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                More <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <CountUp
                    value={stat.value}
                    className="font-display text-3xl text-foreground md:text-4xl"
                  />
                  <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Featured property card */}
            <div className="relative mt-8 overflow-hidden rounded-2xl">
              <div className="relative h-52 w-full">
                <Image
                  src={villaFeatured}
                  alt="Featured property in Brighton"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur">
                Brighton, Australia
              </div>
              <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  aria-label="Previous featured property"
                  className="grid h-8 w-8 place-items-center rounded-full bg-card/80 backdrop-blur transition hover:bg-card"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next featured property"
                  className="grid h-8 w-8 place-items-center rounded-full bg-card/80 backdrop-blur transition hover:bg-card"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
              <div className="absolute bottom-3 left-3 flex flex-col gap-2">
                <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Popular
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative m-2 min-h-[420px] overflow-hidden rounded-2xl sm:min-h-[460px] lg:m-3 lg:min-h-0 lg:h-full">
            <Image
              src={villaMelbourne}
              alt="Luxury Melbourne residence"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60"
            />

            {/* Top-right */}
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
              <Link
                href="/#contact"
                className="rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:opacity-90"
              >
                Contact Us
              </Link>
              <button
                type="button"
                aria-label="Account"
                className="grid h-10 w-10 place-items-center rounded-full bg-card text-foreground"
              >
                <User className="h-4 w-4" />
              </button>
            </div>

            {/* Location pill */}
            <div className="absolute left-4 top-4 flex items-center gap-3 rounded-2xl bg-card/95 p-2 pr-4 backdrop-blur">
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl">
                <Image src={villaMelbourne} alt="" fill className="object-cover" sizes="80px" />
              </div>
              <div className="text-sm leading-tight text-foreground">
                <div className="font-medium">Melbourne VIC,</div>
                <div>Australia</div>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {/* Bottom content */}
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="max-w-xl text-sm leading-relaxed text-white md:text-base">
                Enjoy a luxurious Melbourne lifestyle in residences with breathtaking city views and
                easy access to vibrant culture, dining, and premium amenities.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <label className="relative">
                  <span className="sr-only">Property type</span>
                  <select
                    className={selectClassName}
                    defaultValue=""
                    onChange={(e) => handleNavigate(e.target.value)}
                  >
                    <option value="" disabled>
                      Select Type
                    </option>
                    {propertyTypeOptions.map((option) => (
                      <option key={option.href} value={option.href}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground" />
                </label>

                <label className="relative">
                  <span className="sr-only">Location</span>
                  <select
                    className={selectClassName}
                    defaultValue=""
                    onChange={(e) => handleNavigate(e.target.value)}
                  >
                    <option value="" disabled>
                      Location
                    </option>
                    {locationOptions.map((option) => (
                      <option key={option.href} value={option.href}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground" />
                </label>

                <Link
                  href="/for-sale"
                  className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-foreground"
                >
                  <Search className="h-4 w-4" /> Search
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
