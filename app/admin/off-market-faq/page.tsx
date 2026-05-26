import { OffMarketFaqAdminPanel } from "@/components/admin/OffMarketFaqAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export const metadata = {
  title: "Off Market FAQ",
  robots: { index: false, follow: false },
};

export default function AdminOffMarketFaqPage() {
  return (
    <>
      <AdminPageHeader
        title="Off Market FAQ"
        description="Manage the FAQ section shown on the public Off Market page. Changes are reflected live."
        publicHref="/off-market#faq"
        publicLabel="View Off Market page"
      />
      <OffMarketFaqAdminPanel />
    </>
  );
}
