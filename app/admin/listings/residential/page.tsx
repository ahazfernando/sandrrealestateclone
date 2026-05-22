import { PropertyListingsAdminPanel } from "@/components/admin/PropertyListingsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { LISTING_CATEGORY_PUBLIC_PATH } from "@/lib/listing-category";

export const metadata = {
  title: "Residential Properties For Sale",
  robots: { index: false, follow: false },
};

export default function AdminResidentialListingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Residential Properties For Sale"
        description="Manage residential property cards and detail pages shown on the public For Sale catalogue."
        publicHref={LISTING_CATEGORY_PUBLIC_PATH["residential-sale"]}
        publicLabel="View For Sale"
      />
      <PropertyListingsAdminPanel category="residential-sale" />
    </>
  );
}
