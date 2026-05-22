import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminCommercialAppraisalPage() {
  return (
    <AdminPageHeader
      title="Commercial Appraisals"
      description="Office, retail, and industrial appraisal requests from the commercial section."
      publicHref="/commercial/request-appraisal"
      publicLabel="Open Commercial Appraisal form"
    />
  );
}
