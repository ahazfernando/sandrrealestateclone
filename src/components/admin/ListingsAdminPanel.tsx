"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bed, Bath, Maximize, Home, Building2, KeyRound } from "lucide-react";

import { formatSalePrice } from "@/lib/listing-filters";
import { properties } from "@/lib/properties";

const listingSections = [
  {
    title: "Residential",
    icon: Home,
    links: [
      { label: "For Sale", href: "/for-sale", count: properties.length },
      { label: "Sold", href: "/sold" },
      { label: "Off Market", href: "/off-market" },
    ],
  },
  {
    title: "Lease",
    icon: KeyRound,
    links: [
      { label: "For Lease", href: "/for-lease" },
      { label: "Leased", href: "/leased" },
    ],
  },
  {
    title: "Commercial",
    icon: Building2,
    links: [
      { label: "Commercial For Sale", href: "/commercial/for-sale" },
      { label: "Commercial Sold", href: "/commercial/sold" },
      { label: "Commercial Hub", href: "/commercial" },
    ],
  },
  {
    title: "Rental",
    icon: KeyRound,
    links: [{ label: "Rental Overview", href: "/rental" }],
  },
] as const;

export function ListingsAdminPanel() {
  const featured = properties.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Active listings
          </p>
          <p className="mt-2 font-display text-3xl font-bold">{properties.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">Residential catalogue</p>
        </div>
        <div className="rounded-2xl bg-primary p-5 text-primary-foreground shadow-card">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground/80">
            Avg. guide price
          </p>
          <p className="mt-2 font-display text-3xl font-bold">
            {formatSalePrice(
              Math.round(properties.reduce((sum, p) => sum + p.priceValue, 0) / properties.length),
            )}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Suburbs covered
          </p>
          <p className="mt-2 font-display text-3xl font-bold">
            {new Set(properties.map((p) => p.city)).size}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Melbourne &amp; Victoria</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {listingSections.map(({ title, icon: Icon, links }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h2 className="text-lg font-bold">{title}</h2>
            </div>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target="_blank"
                    className="flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <span>
                      {link.label}
                      {"count" in link ? (
                        <span className="ml-2 text-xs text-muted-foreground">
                          ({link.count} properties)
                        </span>
                      ) : null}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Featured properties</h2>
            <p className="text-sm text-muted-foreground">
              Quick preview of catalogue — full CMS listing editor coming soon.
            </p>
          </div>
          <Link
            href="/for-sale"
            target="_blank"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all listings <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((property) => (
            <Link
              key={property.id}
              href={`/properties/${property.id}`}
              target="_blank"
              className="group overflow-hidden rounded-xl border border-border transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={property.img}
                  alt={property.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="280px"
                />
                <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                  {property.type}
                </span>
              </div>
              <div className="p-4">
                <p className="font-semibold">{formatSalePrice(property.priceValue)}</p>
                <p className="mt-1 line-clamp-1 text-sm font-medium">{property.title}</p>
                <p className="text-xs text-muted-foreground">{property.location}</p>
                <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Bed className="h-3 w-3" />
                    {property.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="h-3 w-3" />
                    {property.baths}
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize className="h-3 w-3" />
                    {property.sqm} m²
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
