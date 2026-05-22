import { ReportsAdminPanel } from "@/components/admin/ReportsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminReportsPage() {
  return (
    <>
      <AdminPageHeader
        title="Reports"
        description="Performance metrics for inquiries, appraisals, and listings."
      />
      <ReportsAdminPanel />
    </>
  );
}
