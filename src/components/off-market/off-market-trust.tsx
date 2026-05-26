import Image from "next/image";
import { Check, Shield, Timer, Users } from "lucide-react";

import teamImage from "@/assets/rentalpage/make_them_look_younger_2K_202605262147.jpeg";

const points = [
  "Qualified buyers only, finance and readiness confirmed before briefings",
  "No public advertising until you approve a wider campaign",
  "Dedicated agent for every off-market brief, not a shared inbox",
  "Melbourne-wide network across residential, coastal, and prestige stock",
] as const;

const metrics = [
  { icon: Shield, value: "100%", label: "Discreet campaigns" },
  { icon: Timer, value: "24H", label: "Briefing turnaround" },
  { icon: Users, value: "2,400+", label: "Registered buyers" },
] as const;

export function OffMarketTrust() {
  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 bg-muted sm:aspect-[5/6] lg:aspect-auto lg:min-h-[480px]">
          <Image
            src={teamImage}
            alt="S&R Estate Agents off-market specialists"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/20 to-transparent"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-black/55 p-5 shadow-xl backdrop-blur-md sm:inset-x-6 sm:bottom-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70">
              Confidential by design
            </p>
            <p className="mt-1.5 font-display text-lg font-semibold text-white sm:text-xl">
              Your brief stays between you and your agent
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {metrics.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col gap-1 text-left">
                  <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">
                    <Icon className="h-3 w-3" strokeWidth={1.6} />
                    <span>{value}</span>
                  </div>
                  <p className="text-[11px] leading-snug text-white/80">{label}</p>
                </div>
              ))}
            </div>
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
            Off-market is how many of Melbourne&apos;s best homes change hands, quietly, quickly,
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
