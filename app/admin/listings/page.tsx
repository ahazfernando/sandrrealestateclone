import Link from "next/link";
import { ArrowUpRight, Building2, Home, KeyRound } from "lucide-react";

import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { LISTING_CATEGORY_LABELS, LISTING_CATEGORY_PUBLIC_PATH } from "@/lib/listing-category";

const listingHub = [
  {
    href: "/admin/listings/residential",
    icon: Home,
    category: "residential-sale" as const,
  },
  {
    href: "/admin/listings/commercial",
    icon: Building2,
    category: "commercial-sale" as const,
  },
  {
    href: "/admin/listings/rental",
    icon: KeyRound,
    category: "rental-lease" as const,
  },
];

export const metadata = {
  title: "Listings",
  robots: { index: false, follow: false },
};

export default function AdminListingsHubPage() {
  return (
    <>
      <AdminPageHeader
        title="Property Listings"
        description="Manage catalogue cards and property detail pages for Residential Properties For Sale, Commercial For Sale, and Rental For Lease. Upload up to 20 images per property via Cloudinary."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {listingHub.map(({ href, icon: Icon, category }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-2xl border border-border bg-card p-6 shadow-card transition hover:border-primary/30 hover:shadow-md"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
              <Icon className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-bold">{LISTING_CATEGORY_LABELS[category]}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Edit properties, photos, pricing, and detail page content.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Open editor{" "}
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <p className="mt-3 text-xs text-muted-foreground">
              Public: {LISTING_CATEGORY_PUBLIC_PATH[category]}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
