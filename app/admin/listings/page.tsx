import Link from "next/link";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { VehicleAvailability } from "@/components/dashboard/VehicleAvailability";
import { ArrowUpRight } from "lucide-react";

const listingLinks = [
  { label: "Residential For Sale", href: "/for-sale" },
  { label: "Sold", href: "/sold" },
  { label: "Off Market", href: "/off-market" },
  { label: "For Lease", href: "/for-lease" },
  { label: "Leased", href: "/leased" },
  { label: "Commercial For Sale", href: "/commercial/for-sale" },
  { label: "Commercial Sold", href: "/commercial/sold" },
  { label: "Rental Overview", href: "/rental" },
];

export default function AdminListingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Listings"
        description="Quick links to public listing pages on the website."
      />
      <div className="mb-8">
        <VehicleAvailability />
      </div>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 text-lg font-bold">Public listing pages</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {listingLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                target="_blank"
                className="flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
