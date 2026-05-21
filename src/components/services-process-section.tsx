"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ClipboardList, KeyRound, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import servicesImage from "@/personalresidence/OurRealtorsImage.jpeg";

type ProcessStep = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: ProcessStep[] = [
  {
    icon: ClipboardList,
    title: "Tell us what you're after",
    description:
      "Share your goals, whether buying, selling, leasing, or investing. We listen first and align on outcomes from day one.",
  },
  {
    icon: Search,
    title: "We handle the strategy",
    description:
      "Sit back while we prepare appraisals, marketing, and negotiations backed by local data and transparent advice.",
  },
  {
    icon: KeyRound,
    title: "Delivered with confidence",
    description:
      "From offer to settlement, we guide you through every step until the keys are in hand and the result exceeds expectation.",
  },
];

export function ServicesProcessSection() {
  return (
    <section className="relative overflow-x-clip border-t border-border bg-muted/20 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header row — 2-col so paragraph aligns with the image column below */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge — no bg, no border, upright arrow */}
            <div className="mb-4 flex items-center gap-1.5 text-sm font-medium text-foreground">
              <ArrowUp className="h-4 w-4" strokeWidth={2} />
              <span>Our Process</span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              Property made simple,
              <br />
              guided every step with Expertise.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:pt-2"
          >
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Whether it&apos;s a family home, a commercial asset, or a rental portfolio, our team
              combines market intelligence with hands-on support so you can move forward with
              clarity with a team of professionals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/request-appraisal"
                className="inline-flex items-center rounded-full border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                Request an Appraisal
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom row — steps left, image right, image stretches to match steps height */}
        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <ul className="space-y-0">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === steps.length - 1;

                return (
                  <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
                    {!isLast ? (
                      <span
                        aria-hidden
                        className="absolute left-5 top-12 bottom-0 w-px -translate-x-1/2 bg-border"
                      />
                    ) : null}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-sm">
                      <Icon className="h-[18px] w-[18px] text-foreground" strokeWidth={1.5} />
                    </div>

                    <div className="pt-0.5">
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="relative min-h-[300px] overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-auto"
          >
            <Image
              src={servicesImage}
              alt="S&R Estate Agents consulting with clients"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
