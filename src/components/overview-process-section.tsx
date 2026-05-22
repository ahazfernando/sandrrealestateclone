import { ArrowUpRight } from "lucide-react";

import type { OverviewProcessContent } from "@/lib/overview-process-steps";

type OverviewProcessSectionProps = {
  content: OverviewProcessContent;
};

export function OverviewProcessSection({ content }: OverviewProcessSectionProps) {
  const { eyebrow, title, titleLine2, subtitle, steps } = content;

  return (
    <section className="border-t border-white/10 bg-black px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="text-center">
          <p className="mb-4 flex items-center justify-center gap-1.5 text-sm font-medium text-white sm:mb-5">
            {eyebrow}
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem]">
            <span className="block">{title}</span>
            {titleLine2 ? <span className="block">{titleLine2}</span> : null}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[15px] sm:leading-7">
            {subtitle}
          </p>
        </header>

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-14 hidden lg:block">
          <span
            aria-hidden
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[5.75rem] h-px bg-white/15"
          />
          <ol className="grid grid-cols-4 gap-6">
            {steps.map((step) => (
              <li key={step.number} className="relative flex flex-col items-center text-center">
                <span
                  aria-hidden
                  className="font-display text-6xl font-bold leading-none text-white/20 xl:text-7xl"
                >
                  {step.number}
                </span>

                <div className="relative mt-6 flex w-full justify-center">
                  <span
                    aria-hidden
                    className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-white/90 ring-4 ring-black"
                  />
                </div>

                <h3 className="mt-6 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/65">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile / tablet: stacked steps */}
        <ol className="mt-12 space-y-10 lg:hidden">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.number} className="relative flex gap-5">
                {!isLast ? (
                  <span
                    aria-hidden
                    className="absolute left-5 top-12 bottom-0 w-px -translate-x-1/2 bg-white/15"
                  />
                ) : null}

                <div className="relative z-10 flex h-10 w-10 shrink-0 flex-col items-center justify-center">
                  <span className="font-display text-xs font-bold text-white/35">
                    {step.number}
                  </span>
                  <span
                    aria-hidden
                    className="mt-1 h-2 w-2 rounded-full bg-white/90 ring-4 ring-black"
                  />
                </div>

                <div className="pt-0.5">
                  <h3 className="text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
