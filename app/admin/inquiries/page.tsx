import { InquiriesTable } from "@/components/dashboard/InquiriesTable";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminInquiriesPage() {
  return (
    <>
      <AdminPageHeader
        title="Inquiries"
        description="All form submissions from residential, commercial, rental, and lease pages."
      />
      <InquiriesTable />
    </>
  );
}
