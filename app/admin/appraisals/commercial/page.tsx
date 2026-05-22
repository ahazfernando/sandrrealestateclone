import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminCommercialAppraisalPage() {
  return <AdminInquiryPage config={adminInquiryPages.commercialAppraisal} />;
}
