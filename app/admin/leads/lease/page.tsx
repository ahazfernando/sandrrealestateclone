import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminLeaseLeadsPage() {
  return <AdminInquiryPage config={adminInquiryPages.leaseWithUs} />;
}
