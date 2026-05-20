import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, UserRound } from "lucide-react";

import realtorTeam1 from "@/assets/realtorteam/cebb0ace4532e076ce996d1200cc5f10 1.png";
import realtorTeam2 from "@/assets/realtorteam/fa3b630537e7c62e9797b11ed41710df 1.png";

const realtors = [
  {
    name: "James Mitchell",
    role: "Lead Listing Agent",
    image: realtorTeam1,
    alt: "James Mitchell, lead listing agent",
  },
  {
    name: "Marcus Chen",
    role: "Buyer Specialist",
    image: realtorTeam2,
    alt: "Marcus Chen, buyer specialist",
  },
] as const;

export function PropertyRealtorsSection() {
  return (
    <section className="mt-20 border-t border-neutral-200 pt-16 lg:mt-28 lg:pt-24">
      <div className="mb-10 max-w-xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">Your team</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Realtors behind this sale
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          Work directly with the specialists who listed this property and know every detail of the
          home.
        </p>
      </div>

      <div className="relative">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {realtors.map((realtor) => (
            <div
              key={realtor.name}
              className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 lg:gap-8"
            >
              <div className="relative h-[min(56vw,340px)] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[380px] sm:w-[52%] lg:h-[420px]">
                <Image
                  src={realtor.image}
                  alt={realtor.alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, 28vw"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white via-white/70 to-transparent sm:hidden"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center gap-5 sm:py-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-[2rem]">
                    {realtor.name}
                  </h3>
                  <p className="mt-1.5 text-base text-neutral-500 sm:text-lg">{realtor.role}</p>
                </div>
                <Link
                  href="/#contact"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 sm:text-[15px]"
                >
                  Contact Now
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto mt-10 max-w-2xl px-2 sm:mt-12 lg:mt-14">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_24px_64px_-24px_rgba(0,0,0,0.18)]">
            <div className="relative p-6 sm:p-8">
              <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs text-neutral-600">
                <UserRound className="h-3.5 w-3.5" strokeWidth={1.75} />
                Our agents
              </div>
              <Building2 className="mb-4 h-6 w-6 text-neutral-800" strokeWidth={1.5} />
              <h3 className="max-w-md text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                Your Gateway to Exceptional Properties Around the World
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-500">
                Discover a different kind of real estate journey, where exceptional properties meet
                unmatched service from agents who guide you at every step.
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Contact the team
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
