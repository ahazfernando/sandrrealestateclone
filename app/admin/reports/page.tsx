import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { StatCards } from "@/components/dashboard/StatCards";

export default function AdminReportsPage() {
  return (
    <>
      <AdminPageHeader
        title="Reports"
        description="Performance metrics for inquiries, appraisals, and listings."
      />
      <div className="space-y-6">
        <StatCards />
        <PerformanceChart />
      </div>
    </>
  );
}
