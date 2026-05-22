import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminRentalAppraisalPage() {
  return (
    <AdminPageHeader
      title="Rental Appraisals"
      description="Investment property rental appraisals submitted via the rental section."
      publicHref="/rental/request-appraisal"
      publicLabel="Open Rental Appraisal form"
    />
  );
}
