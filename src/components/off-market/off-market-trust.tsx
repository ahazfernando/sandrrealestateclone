import Image from "next/image";
import { Check } from "lucide-react";

import teamImage from "@/personalresidence/OurRealtorsImage.jpeg";

const points = [
  "Qualified buyers only — finance and readiness confirmed before briefings",
  "No public advertising until you approve a wider campaign",
  "Dedicated agent for every off-market brief, not a shared inbox",
  "Melbourne-wide network across residential, coastal, and prestige stock",
] as const;

export function OffMarketTrust() {
  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/6] lg:aspect-auto lg:min-h-[480px]">
          <Image
            src={teamImage}
            alt="S&R Estate Agents off-market specialists"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent"
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-black/40 p-5 backdrop-blur-md">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70">
              Confidential by design
            </p>
            <p className="mt-2 font-display text-xl font-bold text-white">
              Your brief stays between you and your agent
            </p>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Why S&amp;R off-market
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Discretion without compromising results
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            Off-market is how many of Melbourne&apos;s best homes change hands — quietly, quickly,
            and with buyers who are ready to act. We run the process with the same rigour as a
            public campaign, without the billboards.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
