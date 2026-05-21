"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { serviceCollections } from "@/lib/service-collections";
import type { ServiceCollection } from "@/lib/service-collections";

function ExpertiseServiceCard({ service, index }: { service: ServiceCollection; index: number }) {
  return (
    <article className="relative h-[min(440px,68vh)] w-full overflow-hidden rounded-3xl">
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />

      <div className="absolute right-5 top-5 z-10 text-right">
        <p className="text-sm font-medium text-white">{service.category}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">What we offer</p>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-5 right-5 font-display text-6xl font-bold leading-none text-white/15 sm:text-7xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute bottom-0 left-0 right-0 z-10 p-6 pr-20">
        <h3 className="font-display text-xl font-semibold leading-tight text-white sm:text-2xl">
          {service.headline}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{service.accent}</p>
      </div>
    </article>
  );
}

export function ShopByServiceSection() {
  return (
    <section id="services" className="scroll-mt-28 border-t border-border bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-4xl lg:mb-14"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Our Services
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-foreground lg:text-5xl xl:text-[3.25rem]">
            Explore our expertise
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Residential, commercial, rental, and advisory services united by local market
            intelligence and a commitment to exceptional client outcomes.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 lg:gap-8">
          {serviceCollections.map((service, index) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Link href={service.path} className="group block h-full">
                <ExpertiseServiceCard service={service} index={index} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
