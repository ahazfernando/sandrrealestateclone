import { PropertyListingsAdminPanel } from "@/components/admin/PropertyListingsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { LISTING_CATEGORY_PUBLIC_PATH } from "@/lib/listing-category";

export const metadata = {
  title: "Commercial For Sale",
  robots: { index: false, follow: false },
};

export default function AdminCommercialListingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Commercial - For Sale"
        description="Manage commercial listings - office, retail, and industrial assets on the public For Sale page."
        publicHref={LISTING_CATEGORY_PUBLIC_PATH["commercial-sale"]}
        publicLabel="View Commercial For Sale"
      />
      <PropertyListingsAdminPanel category="commercial-sale" />
    </>
  );
}
