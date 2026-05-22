import { ListingsAdminPanel } from "@/components/admin/ListingsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminListingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Listings"
        description="Manage and preview residential, commercial, lease, and rental catalogue pages."
        publicHref="/for-sale"
        publicLabel="View public listings"
      />
      <ListingsAdminPanel />
    </>
  );
}
