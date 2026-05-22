import Image from "next/image";
import type { StaticImageData } from "next/image";

import { CountUp } from "@/components/count-up";
import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import skylineBg from "@/home/Give_the_image_again_2K_202605182232.jpeg";

type CommercialMetricsSectionProps = {
  backgroundImage?: StaticImageData;
  backgroundAlt?: string;
};

const metrics = [
  {
    value: "$6B+ AUD",
    label: "Transaction volume since 2017",
  },
  {
    value: "750K+",
    label: "Social media followers",
  },
  {
    value: "$300M+ AUD",
    label: "Worth current listing",
  },
] as const;

export function CommercialMetricsSection({
  backgroundImage = skylineBg,
  backgroundAlt = "Melbourne city skyline at dusk",
}: CommercialMetricsSectionProps = {}) {
  return (
    <section className="relative min-h-[min(85vh,720px)] w-full overflow-hidden">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
      />

      <div className="relative z-10 mx-auto flex min-h-[min(85vh,720px)] w-full max-w-7xl flex-col justify-between px-5 py-16 sm:px-8 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="flex items-start gap-4">
            <Image
              src={navLogo}
              alt=""
              width={40}
              height={40}
              className="mt-1 h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/75 sm:text-[11px]">
                Our numbers
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Why work with us
              </h2>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/20 pt-10 sm:grid-cols-3 sm:gap-6 sm:pt-12 lg:gap-8">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <CountUp
                value={metric.value}
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              />
              <p className="mt-3 max-w-[14rem] text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-white/80 sm:text-[11px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
