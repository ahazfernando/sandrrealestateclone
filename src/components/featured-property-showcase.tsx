"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, TrendingUp } from "lucide-react";

import residenceHero from "@/personalresidence/Generate_me_this_IMage_2K_202605202125.jpeg";
import residenceOne from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import residenceTwo from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";
import residenceThree from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";
import residencePricing from "@/personalresidence/6181ff8342d912a3ef2e960d931d32cd.webp";

const AUTOPLAY_MS = 5000;

const slides = [
  {
    image: residenceHero,
    label: "Modern Estate",
    suburb: "South Yarra, VIC",
    title: "Big things can happen in small spaces.",
    body: "With thoughtful design and smart organization, you can maximize every inch, making room for creativity.",
    footnote: "Whether it's a cozy corner for relaxation or a transformed home workspace.",
  },
  {
    image: residenceOne,
    label: "Coastal Retreat",
    suburb: "Mornington Peninsula, VIC",
    title: "Wake up to the sound of the ocean every day.",
    body: "Coastal properties that blend seamless indoor-outdoor living with the tranquility of waterfront life.",
    footnote: "From beachside escapes to clifftop residences with panoramic sea views.",
  },
  {
    image: residenceThree,
    label: "Architectural Home",
    suburb: "Toorak, VIC",
    title: "Architecture that makes every entrance unforgettable.",
    body: "Distinctive design-led homes where form meets function at the highest level of craftsmanship.",
    footnote: "Statement properties that command attention and appreciate over time.",
  },
];

export function FeaturedPropertyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = (i: number) => setActiveIndex(i);
  const prev = () => goTo(activeIndex === 0 ? slides.length - 1 : activeIndex - 1);
  const next = () => goTo(activeIndex === slides.length - 1 ? 0 : activeIndex + 1);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, isPaused]);

  const slide = slides[activeIndex];
  const slideNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(slides.length).padStart(2, "0");

  return (
    <section
      className="border-t border-border bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        {/* Top row: headline + callout */}
        <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:max-w-3xl sm:text-4xl lg:col-span-8 lg:max-w-none lg:text-[2.6rem]"
          >
            Your primary home
            <br />
            might begin to feel left out.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex items-start gap-3 sm:max-w-md lg:col-span-4 lg:col-start-9 lg:mt-8 lg:max-w-none lg:justify-self-stretch"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-md">
              <Image
                src={residenceTwo}
                alt="Featured listing"
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <p className="max-w-none flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Each listing offers unique features, exceptional quality, and prime locations
            </p>
          </motion.div>
        </div>

        {/* 3-column grid */}
        <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr_1fr] lg:gap-5">
          {/* LEFT - image carousel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent rounded-2xl pointer-events-none" />

              {/* Slide label + suburb - bottom left */}
              <div className="absolute bottom-14 left-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-1"
                  >
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {slide.label}
                    </span>
                    <div className="flex items-center gap-1 text-white/75 text-xs">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {slide.suburb}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnail strip - bottom right, vertical */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
                {slides.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`relative h-10 w-10 overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                      i === activeIndex
                        ? "border-white scale-105 shadow-lg"
                        : "border-white/40 opacity-55 hover:opacity-90 hover:border-white/70"
                    }`}
                    aria-label={`View ${s.label}`}
                  >
                    <Image src={s.image} alt={s.label} fill className="object-cover" sizes="40px" />
                  </button>
                ))}
              </div>

              {/* Auto-progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/20 rounded-b-2xl overflow-hidden">
                {!isPaused && (
                  <motion.div
                    key={activeIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    className="h-full bg-white origin-left"
                  />
                )}
              </div>
            </div>
          </motion.div>

          {/* CENTRE - content card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-[#f7f7f5] p-6 lg:p-7"
          >
            <div className="flex-1">
              {/* Slide counter + progress dots */}
              <div className="mb-5 flex items-center gap-2">
                <span className="font-mono text-2xl font-bold tabular-nums text-foreground">
                  {slideNum}
                </span>
                <div className="flex flex-1 items-center gap-1">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-6 bg-foreground"
                          : "w-2 bg-border hover:bg-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-sm tabular-nums text-muted-foreground">
                  {totalNum}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl font-bold leading-snug text-foreground lg:text-[1.6rem]">
                    {slide.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
                    {slide.body}
                  </p>
                </motion.div>
              </AnimatePresence>

              <Link
                href="/for-sale"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:bg-foreground hover:text-background hover:border-foreground"
              >
                View Listings
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm leading-relaxed text-muted-foreground"
                >
                  {slide.footnote}
                </motion.p>
              </AnimatePresence>

              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous property"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-foreground transition-all duration-200 hover:bg-foreground hover:text-background hover:border-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next property"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-foreground transition-all duration-200 hover:bg-foreground hover:text-background hover:border-foreground"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT - pricing card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={residencePricing}
                alt="Property starting at $256K"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm shadow-sm">
                  <TrendingUp className="h-3 w-3 text-[#6ab04c]" />
                  High Demand
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 lg:p-6">
              <p className="font-display text-xl font-bold text-foreground">
                Pricing starts at $256K AUD
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Premium residential properties across Melbourne&apos;s most sought-after suburbs.
              </p>

              <div className="relative mt-4 h-20 w-full overflow-hidden rounded-xl">
                <Image
                  src={residenceTwo}
                  alt="Melbourne residential property"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 20vw"
                />
              </div>

              <div className="mt-4 flex items-center gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-lg font-bold text-foreground">200+</p>
                  <p className="text-xs text-muted-foreground">Active listings</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="text-lg font-bold text-foreground">98%</p>
                  <p className="text-xs text-muted-foreground">Client satisfaction</p>
                </div>
              </div>

              <Link
                href="/for-sale"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#6ab04c] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#5a9a3e]"
              >
                Explore Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
