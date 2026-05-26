import { PropertyListingsAdminPanel } from "@/components/admin/PropertyListingsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { LISTING_CATEGORY_PUBLIC_PATH } from "@/lib/listing-category";

export const metadata = {
  title: "Rental For Lease",
  robots: { index: false, follow: false },
};

export default function AdminRentalListingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Rental - For Lease"
        description="Manage rental properties with booking sidebar fields - check-in, check-out, guests, and cancellation policies."
        publicHref={LISTING_CATEGORY_PUBLIC_PATH["rental-lease"]}
        publicLabel="View For Lease"
      />
      <PropertyListingsAdminPanel category="rental-lease" />
    </>
  );
}
