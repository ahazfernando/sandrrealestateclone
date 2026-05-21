"use client";

import Image from "next/image";
import { useState } from "react";

import { teamMembers } from "@/lib/team-members";
import { cn } from "@/lib/utils";

export function TeamAccordionSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="team"
      className="scroll-mt-28 border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          Our Team
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Meet the people behind every outcome
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
          Hover or select a profile to explore our leadership and specialists across residential,
          commercial, and rental property.
        </p>

        <div className="mt-12 hidden gap-2 md:flex md:h-[min(520px,68vh)] md:min-h-[420px]">
          {teamMembers.map((member, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={member.name}
                type="button"
                aria-expanded={isActive}
                aria-label={`${member.name}, ${member.role}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={cn(
                  "group relative shrink-0 overflow-hidden rounded-[1.75rem] border-0 bg-muted transition-[flex-grow,width] duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-2",
                  isActive
                    ? "min-w-[min(42%,320px)] flex-[5]"
                    : "min-w-[3.25rem] max-w-[4.25rem] flex-[0.32] hover:flex-[0.45]",
                )}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  priority={index === activeIndex}
                  className={cn(
                    "object-cover grayscale transition-all duration-500",
                    isActive ? "object-[center_18%] scale-100" : "scale-[1.35] object-[center_22%]",
                  )}
                  sizes={
                    isActive ? "(max-width: 1024px) 50vw, 480px" : "(max-width: 1024px) 8vw, 72px"
                  }
                />

                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    isActive
                      ? "bg-gradient-to-br from-violet-300/55 via-violet-100/25 to-transparent opacity-100"
                      : "bg-neutral-200/40 opacity-100",
                  )}
                />

                {isActive ? (
                  <div className="absolute inset-x-0 top-0 z-10 p-6 text-left sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-800 sm:text-[11px]">
                      {member.role}
                    </p>
                    <h3 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]">
                      {member.name}
                    </h3>
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-3 md:hidden">
          {teamMembers.map((member, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={member.name}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "relative w-full overflow-hidden rounded-2xl border-0 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60",
                  isActive ? "min-h-[280px]" : "min-h-[72px]",
                )}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-[center_20%] grayscale"
                  sizes="100vw"
                />
                <div
                  className={cn(
                    "absolute inset-0",
                    isActive
                      ? "bg-gradient-to-br from-violet-300/55 via-violet-100/20 to-black/25"
                      : "bg-neutral-300/50",
                  )}
                />
                <div className="relative z-10 flex min-h-[72px] items-end p-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-900">
                      {member.role}
                    </p>
                    <h3
                      className={cn(
                        "font-display font-bold tracking-tight text-foreground",
                        isActive ? "mt-2 text-2xl" : "mt-1 text-lg",
                      )}
                    >
                      {member.name}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
