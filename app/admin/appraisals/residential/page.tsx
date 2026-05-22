import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminResidentialAppraisalPage() {
  return (
    <AdminPageHeader
      title="Residential Appraisals"
      description="Leads from the Request an Appraisal form — full name, contact, address, and property details."
      publicHref="/request-appraisal"
      publicLabel="Open Request Appraisal form"
    />
  );
}
