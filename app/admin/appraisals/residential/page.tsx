import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminResidentialAppraisalPage() {
  return <AdminInquiryPage config={adminInquiryPages.residentialAppraisal} />;
}
