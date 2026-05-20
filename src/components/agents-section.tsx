import Image from "next/image";
import { ArrowUpRight, Building2, ChevronLeft, ChevronRight, UserRound } from "lucide-react";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import agent03 from "@/estateagents/RealEstateAgent03.jpg";
import agent04 from "@/estateagents/RealEstateAgent04.jpg";
import agent05 from "@/estateagents/RealEstateAgent05.jpg";
import personRealEstate from "@/people/PersonRealEstate.png";
import { cn } from "@/lib/utils";

const agents = [
  { name: "James Mitchell", image: agent01, alt: "James Mitchell, estate agent" },
  { name: "Olivia Carter", image: agent02, alt: "Olivia Carter, estate agent" },
  { name: "Daniel Brooks", image: agent03, alt: "Daniel Brooks, estate agent" },
  { name: "Emily Lawson", image: agent04, alt: "Emily Lawson, estate agent" },
  { name: "Michael Torres", image: agent05, alt: "Michael Torres, estate agent" },
] as const;

type AgentsSectionProps = {
  className?: string;
};

export function AgentsSection({ className }: AgentsSectionProps = {}) {
  return (
    <section className={cn("mt-24 px-4 sm:px-6 lg:px-8", className)}>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative min-h-[460px] overflow-hidden rounded-2xl border border-border bg-card lg:col-span-4 xl:col-span-3">
          <div className="relative z-10 p-6">
            <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs">
              <UserRound className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.75} />
              Our agent
            </div>
            <Building2 className="mb-4 h-6 w-6 text-foreground/80" strokeWidth={1.5} />
            <h3 className="font-display mb-3 max-w-[14rem] text-2xl leading-tight">
              Your Gateway to Exceptional Properties Around the World
            </h3>
            <p className="mb-4 max-w-[13rem] text-xs text-muted-foreground">
              Discover a different kind of real estate journey, where exceptional properties meet
              unmatched service.
            </p>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-28 flex items-end justify-end overflow-hidden">
            <Image
              src={personRealEstate}
              alt="S&R Estate Agents lead consultant"
              width={520}
              height={680}
              className="h-auto max-h-[min(400px,78%)] w-auto max-w-none translate-x-[12%] translate-y-5 object-contain object-bottom"
              sizes="(max-width: 1024px) 85vw, 320px"
            />
          </div>

          <div className="absolute inset-x-4 bottom-4 z-10 rounded-xl bg-background/90 p-4 text-xs backdrop-blur sm:p-5">
            <div className="font-medium text-sm">S&R Consultant</div>
            <div className="mb-3 text-[10px] text-muted-foreground sm:text-xs">Estate Agents</div>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground"
            >
              Contact Me
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-8 xl:col-span-9">
          <div className="mb-6 flex items-start justify-between">
            <h2 className="font-display text-4xl md:text-5xl">
              Contact With
              <br />
              Our Top Agents
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous agents"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next agents"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mb-8 max-w-md text-sm text-muted-foreground">
            Our expert real estate agents are here to guide you every step of the way.
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {agents.map((agent) => (
              <div key={agent.name} className="rounded-2xl border border-border bg-card p-3">
                <div className="relative mb-3 aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={agent.image}
                    alt={agent.alt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 180px"
                  />
                </div>
                <div className="text-xs font-medium">{agent.name}</div>
                <div className="text-[10px] text-muted-foreground">Agents</div>
              </div>
            ))}
          </div>

          <h1 className="font-display mt-10 flex max-w-3xl flex-wrap items-center gap-2 text-3xl leading-tight md:mt-12 md:gap-3 md:text-4xl lg:text-[2.75rem]">
            Trusted advisors for Melbourne, Victoria, and beyond
            <ArrowUpRight
              className="h-7 w-7 shrink-0 md:h-8 md:w-8"
              strokeWidth={1.75}
              aria-hidden
            />
          </h1>
        </div>
      </div>
    </section>
  );
}
