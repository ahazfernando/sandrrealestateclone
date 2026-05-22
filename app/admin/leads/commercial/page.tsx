import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminCommercialLeadsPage() {
  return (
    <AdminPageHeader
      title="Commercial Inquiries"
      description="Sell and inquiry leads from the commercial Sell With Us page."
      publicHref="/commercial/sell-with-us"
      publicLabel="Open Commercial Sell form"
    />
  );
}
