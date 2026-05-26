import Image from "next/image";
import type { StaticImageData } from "next/image";
import { Eye, Lock, Shield, Users, type LucideIcon } from "lucide-react";

import skylineBg from "@/home/Give_the_image_again_2K_202605182232.jpeg";
import { cn } from "@/lib/utils";

export type MetricItem = {
  value: string;
  label: string;
  icon?: LucideIcon;
};

export const defaultFooterMetrics: MetricItem[] = [
  { value: "10+", label: "Years industry experience", icon: Shield },
  { value: "24H", label: "Typical appraisal turnaround", icon: Eye },
  { value: "2,400+", label: "Registered buyers", icon: Users },
  { value: "100%", label: "Licensed & insured agents", icon: Lock },
];

export const offMarketFooterMetrics: MetricItem[] = [
  { value: "100%", label: "Discreet campaigns", icon: Lock },
  { value: "2,400+", label: "Registered buyers", icon: Users },
  { value: "24H", label: "Avg. briefing turnaround", icon: Eye },
  { value: "10+", label: "Years off-market expertise", icon: Shield },
];

type CommercialMetricsSectionProps = {
  backgroundImage?: StaticImageData;
  backgroundAlt?: string;
  metrics?: MetricItem[];
  eyebrow?: string;
  title?: string;
};

export function CommercialMetricsSection({
  backgroundImage = skylineBg,
  backgroundAlt = "Melbourne city skyline at dusk",
  metrics = defaultFooterMetrics,
  eyebrow,
  title,
}: CommercialMetricsSectionProps = {}) {
  return (
    <section className="relative min-h-[min(85vh,720px)] w-full overflow-hidden">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        className="object-cover object-center"
        sizes="100vw"
        priority={false}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
      />

      <div className="absolute inset-0 z-10 px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
        <div className="mx-auto flex h-full w-full max-w-[100rem] flex-col justify-between gap-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70 sm:text-xs">
              {eyebrow ?? "Our numbers"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              {title ?? "Why work with us"}
            </h2>
          </div>

          <div className="pb-2 sm:pb-4 lg:pb-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {metrics.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-black/40 px-4 py-5 text-center backdrop-blur-md",
                    "sm:gap-3 sm:px-5 sm:py-6",
                  )}
                >
                  {Icon ? (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <Icon className="h-4 w-4 text-white/90" strokeWidth={1.5} aria-hidden />
                    </div>
                  ) : null}
                  <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {value}
                  </p>
                  <p className="text-[10px] font-medium uppercase leading-snug tracking-[0.18em] text-white/65 sm:text-[11px]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
