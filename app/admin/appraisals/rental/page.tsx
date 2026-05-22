import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminRentalAppraisalPage() {
  return <AdminInquiryPage config={adminInquiryPages.rentalAppraisal} />;
}
