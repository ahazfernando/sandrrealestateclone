import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import teamImage from "@/personalresidence/OurRealtorsImage.jpeg";

export function RentalCtaSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-sm border border-border bg-card lg:grid-cols-2 lg:gap-0">
        <div className="relative aspect-[4/3] min-h-[280px] lg:aspect-auto lg:min-h-[420px]">
          <Image
            src={teamImage}
            alt="S&R rental property specialists"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="p-8 sm:p-10 lg:p-14">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Start a conversation
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to find your next rental?
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Whether you are searching for a home or leasing your property, our rental specialists
            will guide you with local insight and a seamless process from enquiry to keys.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#properties"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Browse listings
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+61395559991"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
            >
              Call 03 9555 9991
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
