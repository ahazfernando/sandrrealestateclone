import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import listingOne from "@/assets/realtorteam/fa3b630537e7c62e9797b11ed41710df 1.png";
import listingTwo from "@/assets/realtorteam/6181ff8342d912a3ef2e960d931d32cd.webp";
import listingThree from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";

const listings = [
  {
    image: listingOne,
    title: "Collins Street Tower — Level 24",
    location: "Melbourne CBD, VIC",
    type: "Office",
    size: "1,240 sqm",
  },
  {
    image: listingTwo,
    title: "Southbank Waterfront Retail",
    location: "Southbank, VIC",
    type: "Retail",
    size: "680 sqm",
  },
  {
    image: listingThree,
    title: "Industrial Park — Stage 2",
    location: "Dandenong South, VIC",
    type: "Industrial",
    size: "4,500 sqm",
  },
] as const;

export function CommercialListingsSection() {
  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Featured opportunities
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Current commercial listings
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Explore premium office, retail, and industrial opportunities across Melbourne and
              beyond — curated for investors and occupiers ready to move.
            </p>
          </div>
          <Link
            href="/#properties"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-xs font-medium text-foreground transition hover:bg-muted"
          >
            View all listings
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {listings.map((listing) => (
            <article
              key={listing.title}
              className="group overflow-hidden rounded-sm border border-border bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {listing.type}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-foreground">{listing.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{listing.location}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {listing.size}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
